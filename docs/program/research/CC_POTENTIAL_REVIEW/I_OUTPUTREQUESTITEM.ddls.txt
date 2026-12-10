@AbapCatalog.sqlViewName: 'IOUTREQITEM'
@AbapCatalog.compiler.compareFilter: true
@VDM.viewType: #BASIC
@ClientHandling.type: #INHERITED
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.authorizationCheck:#NOT_REQUIRED
@AccessControl.personalData.blocking: #REQUIRED
@ObjectModel.semanticKey: ['OutputRequestItem','OutputRequestItemStatus']

@ObjectModel: {
   usageType.serviceQuality: #B,
   usageType.sizeCategory: #XXL,
   usageType.dataClass: #TRANSACTIONAL,
   compositionRoot: false
}
@EndUserText.label: 'Output Request Item'

// IMPORTANT:
// This view is currently not protected via a DCL, means - there is no authority check or DPP ( data privacy ) check.
// If you use this view, you therefore shall take care of the DPP compliance on your own.
// DCL0 will be added soon(https://sapjira.wdf.sap.corp/browse/CFNDOM-4205).

define view I_OutputRequestItem
  as select from P_OutputRequestItem
  association [0..*] to I_OutputRequestItemEmail      as _Email                       on  $projection.OutputRequestItemUUID = _Email.OutputRequestItemUUID
  association [1..1] to I_OutputRequest               as _OutputRequest               on  $projection.OutputRequestUUID = _OutputRequest.OutputRequestUUID
  association [0..1] to I_OutputRequestItemStatus     as _OutputRequestItemStatus     on  $projection.OutputRequestItemStatus = _OutputRequestItemStatus.OutputRequestItemStatus
  association [0..1] to I_OutputControlApplObjectType as _OutputControlApplObjectType on  $projection.OutputControlApplObjectType = _OutputControlApplObjectType.OutputControlApplObjectType
  association [0..1] to I_OutputChannel               as _OutputChannel               on  $projection.OutputChannel = _OutputChannel.OutputChannel
  association [0..1] to I_OutputSenderOrgCenterType   as _OrgCenterType               on  $projection.SenderOrganizationalCenterType = _OrgCenterType.SenderOrganizationalCenterType
  association [0..1] to I_OutputSenderOrgUnitType     as _OrgUnitType                 on  $projection.SenderOrganizationalUnitType = _OrgUnitType.SenderOrganizationalUnitType
  association [0..1] to I_DispatchTime                as _DispatchTime                on  $projection.DispatchTime = _DispatchTime.DispatchTime
  // association [1..1] to I_OutputRecipient             as _Recipient                   on  $projection.Recipient = _Recipient.BusinessPartner
  association [0..1] to I_OutputControlOutputType     as _OutputDocumentType          on  $projection.OutputDocumentType          = _OutputDocumentType.OutputDocumentType
                                                                                      and $projection.OutputControlApplObjectType = _OutputDocumentType.OutputControlApplObjectType
  association [0..1] to I_OCFormTemplate              as _FormTemplate                on  $projection.OutputControlApplObjectType = _FormTemplate.OutputControlApplObjectType
                                                                                      and $projection.OutputDocumentType          = _FormTemplate.OutputDocumentType
                                                                                      and $projection.FormTemplateType            = _FormTemplate.FormType
                                                                                      and $projection.FormTemplate                = _FormTemplate.FormTemplate
  association [0..*] to I_OutputRequestItemLog        as _OutputRequestItemLog        on  $projection.OutputRequestItemUUID = _OutputRequestItemLog.OutputRequestItemUUID

{
  key P_OutputRequestItem.OutputRequestItemUUID,
      P_OutputRequestItem.OutputRequestUUID,
      @ObjectModel.foreignKey.association: '_OutputControlApplObjectType'
      P_OutputRequestItem.OutputControlApplObjectType,
      P_OutputRequestItem.OutputControlApplicationObject,
      P_OutputRequestItem.OutputRequestItem,
      @ObjectModel.foreignKey.association: '_OutputRequestItemStatus'
      P_OutputRequestItem.OutputRequestItemStatus,
      @ObjectModel.foreignKey.association: '_OutputDocumentType'
      P_OutputRequestItem.OutputDocumentType,
      //      @ObjectModel.foreignKey.association: '_Recipient'
      P_OutputRequestItem.Recipient,
      P_OutputRequestItem.RecipientRole,
      @ObjectModel.foreignKey.association: '_OutputChannel'
      P_OutputRequestItem.OutputChannel,
      @ObjectModel.foreignKey.association: '_FormTemplate'
      P_OutputRequestItem.FormTemplate,
      P_OutputRequestItem.FormTemplateType,
      P_OutputRequestItem.FormTemplateLanguage,
      P_OutputRequestItem.FormTemplateCountry,
      P_OutputRequestItem.SenderOrganizationalCenter,
      @ObjectModel.foreignKey.association: '_OrgCenterType'
      P_OutputRequestItem.SenderOrganizationalCenterType,
      P_OutputRequestItem.SenderOrganizationalUnit,
      @ObjectModel.foreignKey.association: '_OrgUnitType'
      P_OutputRequestItem.SenderOrganizationalUnitType,
      P_OutputRequestItem.SenderCountry,
      P_OutputRequestItem.SenderEmailAddress,
      P_OutputRequestItem.ApplicationLogHandle,
      P_OutputRequestItem.TotalPageNumber,
      P_OutputRequestItem.IsChangeDocument,
      @ObjectModel.foreignKey.association: '_DispatchTime'
      P_OutputRequestItem.DispatchTime,
      P_OutputRequestItem.OutputRequestItemRefUUID,
      P_OutputRequestItem.EmailTemplate,
      P_OutputRequestItem.EmailSubjectText,
      P_OutputRequestItem.EmailBodyText,
      P_OutputRequestItem.PrintQueue,
      P_OutputRequestItem.PrintCopyNumber,
      P_OutputRequestItem.PrintingMethod,
      P_OutputRequestItem.OutputQueue,
      P_OutputRequestItem.OutputQueueItem,
      P_OutputRequestItem.OutputItemDataTransferMode,
      P_OutputRequestItem.XMLMessage,
      P_OutputRequestItem.CreationDateTime,
      P_OutputRequestItem.CreatedByUser,
      P_OutputRequestItem.LastChangeDateTime,
      P_OutputRequestItem.LastChangedByUser,
      P_OutputRequestItem.KnowledgeProviderObjectCat,
      P_OutputRequestItem.KnowledgeProviderObject,
      P_OutputRequestItem.FormPDFIsUntagged,

      /* Associations */
      @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
      _Email,
      @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
      _OutputRequestItemLog,
      @ObjectModel.association.type: [#TO_COMPOSITION_PARENT,#TO_COMPOSITION_ROOT]
      _OutputRequest,
      _OutputControlApplObjectType,
      _OutputDocumentType,
      _OutputRequestItemStatus,
      _OutputChannel,
      _OrgUnitType,
      _OrgCenterType,
      _DispatchTime,
      _FormTemplate
}
