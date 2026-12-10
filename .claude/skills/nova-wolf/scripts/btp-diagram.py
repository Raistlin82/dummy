#!/usr/bin/env python3
"""
A diagram of SAP BTP from a JSON spec, with the builder of the skill btp-diagram-generator (run pilot B3 of 2/12/2026,
decision of the PO: the agent writes only the JSON, never code; this script is ours and fixed).

    python3 <skill>/scripts/btp-diagram.py --spec docs/architecture/<name>-L1.json [--check]

The spec (every field checked, nothing else accepted):
    {"level": "L0|L1|L2", "title": "...", "output": "docs/architecture/<name>-L1.drawio",
     "nodes": [{"id": "btp", "type": "btp_container"}, {"id": "sub", "type": "subaccount", "parent": "btp", "label": "Subaccount"},
               {"id": "wz", "type": "service", "name": "work zone", "in": "sub"}, {"id": "eu", "type": "user", "label": "End User", "left_of": "btp"},
               {"id": "s4", "type": "external", "label": "SAP S/4HANA", "kind": "sap", "right_of": "btp"}],
     "edges": [{"from": "eu", "to": "wz", "kind": "std", "direction": "right"}]}
Types: btp_container, subaccount, inner_card, service, user, app_client, external, idp. A node is placed by x/y, or next
to an earlier node (in, right_of, left_of, below, above). The spec and the output stay in docs/ of the folder.

It builds the diagram (save() of the builder validates and writes it atomically), then runs validate_diagram.py of the
skill with --quality showcase --json, and writes next to the .drawio its receipt (<name>.receipt.json) and, when the
command line of draw.io is there, its PNG. Exit 0 only when the showcase validation passes; --check only checks the spec.
"""
import argparse
import json
import math
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

LEVELS = ('L0', 'L1', 'L2')
EDGE_KINDS = ('std', 'dblhd', 'dashed', 'optional', 'auth', 'scim', 'trust', 'neutral')
DIRECTIONS = ('right', 'left', 'up', 'down')
PLACES = ('in', 'right_of', 'left_of', 'below', 'above')
GEOMETRY = ('x', 'y', 'w', 'h', 'gap')
# the fields of each type: what the builder takes, nothing else
TYPES = {
    'btp_container': {'x', 'y', 'w', 'h', 'sub_label', 'env_label', 'with_logo'},
    'subaccount': {'parent', 'label', 'x', 'y', 'w', 'h'},
    'inner_card': {'parent', 'label', 'x', 'y', 'w', 'h'},
    'service': {'name', 'label', 'gap', 'x', 'y', *PLACES},
    'user': {'label', 'kind', 'gap', 'x', 'y', 'right_of', 'left_of', 'below', 'above'},
    'app_client': {'label', 'gap', 'x', 'y', 'right_of', 'left_of', 'below', 'above'},
    'external': {'label', 'kind', 'gap', 'x', 'y', 'right_of', 'left_of', 'below', 'above'},
    'idp': {'label', 'gap', 'x', 'y', 'right_of', 'left_of', 'below', 'above'},
}
KINDS = {'user': ('sap', 'non-sap', 'highlight'), 'external': ('sap', 'non-sap')}
ID = re.compile(r'^[a-z][a-z0-9_-]{0,39}$')
FILE = re.compile(r'^docs/[A-Za-z0-9_./-]+$')
MAX_NODES, MAX_EDGES, MAX_TEXT = 200, 400, 200


class SpecError(ValueError):
    pass


def inside_docs(root, rel, suffix):
    """The path of a file of the spec, relative to the folder: under docs/, no climbing, the right suffix."""
    if not isinstance(rel, str) or not FILE.match(rel) or '..' in rel.split('/') or not rel.endswith(suffix):
        raise SpecError(f'{rel!r}: a file of docs/ of the folder ending in {suffix}, without ..')
    full = (root / rel).resolve()
    docs = (root / 'docs').resolve()
    if docs not in full.parents:
        raise SpecError(f'{rel}: outside docs/ of the folder')
    return full


def check_spec(spec, root):
    """Every field of the spec, or SpecError: what the builder will be given, and nothing else."""
    if not isinstance(spec, dict) or set(spec) - {'level', 'title', 'output', 'nodes', 'edges'}:
        raise SpecError('the spec is an object with level, title, output, nodes and edges only')
    if spec.get('level') not in LEVELS:
        raise SpecError(f'level is one of {", ".join(LEVELS)}')
    if not isinstance(spec.get('title'), str) or not spec['title'].strip() or len(spec['title']) > MAX_TEXT:
        raise SpecError(f'title is a text of at most {MAX_TEXT} characters')
    inside_docs(root, spec.get('output'), '.drawio')
    nodes, edges = spec.get('nodes'), spec.get('edges', [])
    if not isinstance(nodes, list) or not nodes or len(nodes) > MAX_NODES:
        raise SpecError(f'nodes is a list of 1 to {MAX_NODES} nodes')
    if not isinstance(edges, list) or len(edges) > MAX_EDGES:
        raise SpecError(f'edges is a list of at most {MAX_EDGES} edges')
    seen = {}
    for n, node in enumerate(nodes):
        where = f'node {n + 1}'
        if not isinstance(node, dict):
            raise SpecError(f'{where}: an object')
        kind = node.get('type')
        if kind not in TYPES:
            raise SpecError(f'{where}: type is one of {", ".join(TYPES)}')
        extra = set(node) - TYPES[kind] - {'id', 'type'}
        if extra:
            raise SpecError(f'{where} ({kind}): fields not taken: {", ".join(sorted(extra))}')
        nid = node.get('id')
        if not isinstance(nid, str) or not ID.match(nid) or nid in seen:
            raise SpecError(f'{where}: id is a new name of lower case letters, digits, _ and - (at most 40)')
        for field in ('label', 'name', 'sub_label', 'env_label'):
            if field in node and (not isinstance(node[field], str) or len(node[field]) > MAX_TEXT):
                raise SpecError(f'{where}: {field} is a text of at most {MAX_TEXT} characters')
        if kind == 'service' and not (isinstance(node.get('name'), str) and node['name'].strip()):
            raise SpecError(f'{where}: a service needs its name (as the icons of the skill call it, e.g. "work zone")')
        if kind == 'external' and not node.get('label'):
            raise SpecError(f'{where}: an external system needs its label')
        if 'kind' in node and node['kind'] not in KINDS.get(kind, ()):
            raise SpecError(f'{where}: kind is one of {", ".join(KINDS.get(kind, ()))}')
        if 'with_logo' in node and not isinstance(node['with_logo'], bool):
            raise SpecError(f'{where}: with_logo is true or false')
        for field in GEOMETRY:
            value = node.get(field)
            if value is not None and (isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or not 0 <= value <= 5000):
                raise SpecError(f'{where}: {field} is a number from 0 to 5000')
        for field in (*PLACES, 'parent'):
            if field in node and node[field] not in seen:
                raise SpecError(f'{where}: {field} names an earlier node ({node[field]!r} is not one)')
        if kind in ('subaccount', 'inner_card') and not node.get('parent'):
            raise SpecError(f'{where}: a {kind} needs its parent')
        if sum(1 for field in PLACES if field in node) > 2:
            raise SpecError(f'{where}: at most a container (in) and one neighbour')
        seen[nid] = kind
    for n, edge in enumerate(edges):
        where = f'edge {n + 1}'
        if not isinstance(edge, dict) or set(edge) - {'from', 'to', 'kind', 'direction'}:
            raise SpecError(f'{where}: an object with from, to, kind and direction only')
        for end in ('from', 'to'):
            if edge.get(end) not in seen:
                raise SpecError(f'{where}: {end} names a node ({edge.get(end)!r} is not one)')
        if edge.get('kind', 'std') not in EDGE_KINDS:
            raise SpecError(f'{where}: kind is one of {", ".join(EDGE_KINDS)}')
        if 'direction' in edge and edge['direction'] not in DIRECTIONS:
            raise SpecError(f'{where}: direction is one of {", ".join(DIRECTIONS)}')
    return spec


def builder_scripts():
    """The scripts folder of the skill btp-diagram-generator staged beside this skill (.claude/skills of the folder): never one
    of the user or of a plugin, which no step stages (independent review of the third round, F1)."""
    here = Path(os.path.abspath(__file__))
    for folder in [here.parents[2] / 'btp-diagram-generator' / 'scripts']:
        if (folder / 'btp_builder' / '__init__.py').is_file() and (folder / 'validate_diagram.py').is_file():
            return folder
    raise SpecError('the skill btp-diagram-generator is not installed: it is a skill of the step (node .claude/nova/install.mjs next stages it)')


def build(spec, root, scripts):
    sys.path.insert(0, str(scripts))
    from btp_builder import BtpDiagram  # noqa: E402 (the builder of the skill, read only)
    d = BtpDiagram(level=spec['level'], title=spec['title'])
    refs = {}
    for node in spec['nodes']:
        kind = node['type']
        args = {k: v for k, v in node.items() if k not in ('id', 'type', *PLACES, 'parent')}
        places = {('in_' if k == 'in' else k): refs[node[k]] for k in PLACES if k in node}
        if kind == 'btp_container':
            ref = d.btp_container(**args)
        elif kind in ('subaccount', 'inner_card'):
            ref = getattr(d, kind)(parent=refs[node['parent']], **args)
        elif kind == 'service':
            ref = d.service(args.pop('name'), **args, **places)
        else:
            ref = getattr(d, kind)(**args, **places)
        refs[node['id']] = ref
    for edge in spec.get('edges', []):
        d.connect(refs[edge['from']], refs[edge['to']], **{k: v for k, v in edge.items() if k in ('kind', 'direction')})
    return d.save(str(root / spec['output']))


def main(argv=None):
    parser = argparse.ArgumentParser(description='A diagram of SAP BTP from a JSON spec, validated')
    parser.add_argument('--spec', required=True)
    parser.add_argument('--check', action='store_true', help='only check the spec')
    args = parser.parse_args(argv)
    root = Path(os.getcwd()).resolve()
    try:
        spec_file = inside_docs(root, args.spec, '.json')
        try:
            spec = json.loads(spec_file.read_text(encoding='utf-8'))
        except (OSError, json.JSONDecodeError) as error:
            raise SpecError(f'{args.spec}: {error}')
        check_spec(spec, root)
        if args.check:
            print(json.dumps({'ok': True, 'spec': args.spec, 'output': spec['output']}))
            return 0
        scripts = builder_scripts()
        drawio = build(spec, root, scripts)
    except SpecError as error:
        print(json.dumps({'ok': False, 'error': str(error)}))
        return 2
    except ValueError as error:
        # save() of the builder: the validation failed, nothing written
        print(json.dumps({'ok': False, 'error': f'the builder refused the diagram: {error}'}))
        return 1
    out = Path(drawio)
    check = subprocess.run([sys.executable, str(scripts / 'validate_diagram.py'), str(out), '--quality', 'showcase', '--json'],
                           capture_output=True, text=True, cwd=root)
    try:
        receipt = json.loads(check.stdout)
    except json.JSONDecodeError:
        receipt = {'ok': False, 'output': (check.stdout + check.stderr)[-2000:]}
    validation = receipt.get('validation', receipt)
    passed = check.returncode == 0 and not validation.get('errors') and not validation.get('warnings')
    png = None
    tool = shutil.which('drawio') or shutil.which('draw.io')
    if tool and passed:
        target = out.with_suffix('.png')
        made = subprocess.run([tool, '-x', '-f', 'png', '-o', str(target), str(out)], capture_output=True, text=True)
        png = str(target.relative_to(root)) if made.returncode == 0 and target.is_file() else None
    summary = {'ok': passed, 'drawio': str(out.relative_to(root)), 'png': png,
               **({} if png or not passed else {'pngMissing': 'the command line of draw.io is not on this machine: the .drawio is validated, the PNG is exported where it is'}),
               'validation': str(out.with_suffix('.receipt.json').relative_to(root))}
    out.with_suffix('.receipt.json').write_text(json.dumps({'quality': 'showcase', **receipt}, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(summary))
    return 0 if passed else 1


if __name__ == '__main__':
    sys.exit(main())
