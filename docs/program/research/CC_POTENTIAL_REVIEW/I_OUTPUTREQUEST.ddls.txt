@AbapCatalog.sqlViewName: 'IOUTREQ'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey:true
@VDM.viewType: #BASIC
@ClientHandling.type: #INHERITED
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ObjectModel: {
   usageType.serviceQuality: #A,
   usageType.sizeCategory: #XL,
   usageType.dataClass: #TRANSACTIONAL,
   compositionRoot: true
}
@EndUserText.label: 'Output Request'

define view I_OutputRequest
  as select from P_OutputRequest
  association [0..*] to I_OutputRequestItem as _Item on $projection.OutputRequestUUID = _Item.OutputRequestUUID
{
  key P_OutputRequest.OutputRequestUUID,
      P_OutputRequest.OutputControlApplObjectType,
      P_OutputRequest.OutputControlApplicationObject,
      P_OutputRequest.OutputParameterText,
      P_OutputRequest.ApplicationLogHandle,
      /* Associations */
      @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
      _Item
}          
  
  
  
  
  
  
  
  
  
  
  
  
  
 