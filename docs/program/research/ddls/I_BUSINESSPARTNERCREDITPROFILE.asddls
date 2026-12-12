@ObjectModel: { usageType: { dataClass:      #MASTER, //data is read in high volume via this view, but is changed only in small quantities
                             sizeCategory:   #L,      //we expecte to have less than 10.000.000 records
                             serviceQuality: #A       //CDS view is intended for mass processing (building a list by SADL)
                           },
                semanticKey:       ['BusinessPartner'],  //Enable semantic (intend-based) navigation
                representativeKey:  'BusinessPartner'
              }
              
@Analytics.technicalName: 'IBPCRDTPROFILE'

@AccessControl: { authorizationCheck:     #MANDATORY,
                  personalData.blocking:  #BLOCKED_DATA_EXCLUDED //data privacy, hide data from blocked business partners
                }

@VDM: { viewType:                #BASIC,
        lifecycle.contract.type: #SAP_INTERNAL_API
      }

@EndUserText.label: 'Credit Profile of Business Partner'
@Consumption.dbHints: [ 'USE_HEX_PLAN' ]

define view entity I_BusinessPartnerCreditProfile
  as select from ukmbp_cms as _CreditProfile
  //Business Partner data
  association [0..1] to I_BusinessPartner           as _BusinessPartner         on $projection.BusinessPartner = _BusinessPartner.BusinessPartner
  association [0..1] to I_CreditMgmtBPAddress       as _CreditMgmtBPAddress     on $projection.BusinessPartner = _CreditMgmtBPAddress.BusinessPartner //for reading address data via association
  
  // Customizing
  association [0..1] to I_CrdtMBusPartnerGroup      as _CrdtMBusPartnerGroup    on $projection.CrdtMgmtBusinessPartnerGroup = _CrdtMBusPartnerGroup.CrdtMgmtBusinessPartnerGroup
  association [0..1] to I_CreditRiskClass           as _RiskClass               on $projection.CreditRiskClass = _RiskClass.CreditRiskClass
  association [0..1] to I_CreditRiskClass           as _CalcRiskClass           on $projection.CalculatedCreditRiskClass = _CalcRiskClass.CreditRiskClass
  association [0..1] to I_CreditCheckRule           as _CheckRule               on $projection.CreditCheckRule = _CheckRule.CreditCheckRule
  association [0..1] to I_CrdtScoreAndLmtCalcRule   as _CalcRule                on $projection.CreditScoreAndLimitCalcRule = _CalcRule.CreditScoreAndLimitCalcRule

{
      //_CreditProfile
      @ObjectModel: { foreignKey: { association: '_BusinessPartner' } }
  key _CreditProfile.partner                                                                as BusinessPartner,
      _CreditProfile.own_rating                                                             as CreditWorthinessScoreValue,
      @ObjectModel: { foreignKey: { association: '_CheckRule' } }
      _CreditProfile.check_rule                                                             as CreditCheckRule,
      @ObjectModel: { foreignKey: { association: '_CalcRule' } }
      cast( _CreditProfile.limit_rule as ukm_limit_and_score_calc_rule preserving type )    as CreditScoreAndLimitCalcRule,
      @Semantics: { businessDate: { to: true } }
      _CreditProfile.rating_val_date                                                        as CrdtWrthnssScoreValdtyEndDate,
      _CreditProfile.rating_chg_date                                                        as CrdtWorthinessScoreLastChgDate,
      //alternate_bp,    obsolete DB field
      _CreditProfile.own_rating_calc                                                        as CalcdCrdtWorthinessScoreValue,
      @ObjectModel: { foreignKey: { association: '_RiskClass' } }
      _CreditProfile.risk_class                                                             as CreditRiskClass,
      @ObjectModel: { foreignKey: { association: '_CalcRiskClass' } }
      cast( _CreditProfile.risk_class_calc as ukm_calculated_risk_class_2 preserving type ) as CalculatedCreditRiskClass,
      _CreditProfile.risk_class_chgdt                                                       as CreditRiskClassLastChangeDate,
      @ObjectModel: { foreignKey: { association: '_CrdtMBusPartnerGroup' } }
      _CreditProfile.credit_group                                                           as CrdtMgmtBusinessPartnerGroup,

      _CreditProfile.customer_since_year                                                    as CustBusinessRelshpStartYear,

      @Semantics.systemDateTime.lastChangedAt:true
      _CreditProfile.last_changed_at                                                        as BPLastChangeDateTime,

      _BusinessPartner,
      _CreditMgmtBPAddress,

      _CrdtMBusPartnerGroup,
      _RiskClass,
      _CalcRiskClass,
      _CheckRule,
      _CalcRule

}
