import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFumigationCrew = defineObject({
  apiName: "FumigationCrew",
  displayName: "Fumigation Crew",
  pluralDisplayName: "Fumigation Crews",
  description: "A registered pest-control and fumigation crew unit with assigned personnel and certification status.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    certificationLevel: str(),
    activeMemberCount: int(),
    isCertified: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentSite = defineObject({
  apiName: "TreatmentSite",
  displayName: "Treatment Site",
  pluralDisplayName: "Treatment Sites",
  description: "A physical location requiring pest or weed control treatment, with environmental and regulatory attributes.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    siteType: str(),
    riskScore: dbl(),
    isQuarantineZone: bool(),
    lastAssessmentDate: ts(),
    taskId: str(),
    incidentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentTask = defineObject({
  apiName: "TreatmentTask",
  displayName: "Treatment Task",
  pluralDisplayName: "Treatment Tasks",
  description: "A scheduled fumigation or pest/weed-control task linking a crew to a site with execution status.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    executionStatus: str(),
    chemicalVolumeLiters: dbl(),
    crewId: str(),
    governanceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement order for fumigation chemicals, PPE, or equipment needed for treatment operations.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemCategory: str(),
    quantity: int(),
    unitCost: dbl(),
    isFulfillable: bool(),
    orderDate: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An immutable audit entry produced by the PestCoordGovernor for each governed decision or escalation.",
  primaryKeyPropertyApiName: "governanceId",
  titlePropertyApiName: "governanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governanceId: str(),
    decisionOutcome: str(),
    governorNodeId: str(),
    complianceScore: dbl(),
    requiresHumanApproval: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A recorded safety or environmental incident arising from pest-control operations at a treatment site.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentType: str(),
    severityLevel: int(),
    isResolved: bool(),
    reportedAt: ts(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objFumigationCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentTask,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkTaskAtSite = defineLink({
  apiName: "taskAtSite",
  one: {
    object: objTreatmentTask,
    metadata: {
      apiName: "siteTasks",
      displayName: "siteTasks",
      pluralDisplayName: "siteTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentSite,
    metadata: {
      apiName: "taskSite",
      displayName: "taskSite",
      pluralDisplayName: "taskSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkTaskRequiresSupply = defineLink({
  apiName: "taskRequiresSupply",
  one: {
    object: objTreatmentTask,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyTask",
      displayName: "supplyTask",
      pluralDisplayName: "supplyTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkGovernanceCoversTask = defineLink({
  apiName: "governanceCoversTask",
  one: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentTask,
    metadata: {
      apiName: "governingRecord",
      displayName: "governingRecord",
      pluralDisplayName: "governingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governanceId",
});

export const linkIncidentAtSite = defineLink({
  apiName: "incidentAtSite",
  one: {
    object: objSafetyIncident,
    metadata: {
      apiName: "siteIncidents",
      displayName: "siteIncidents",
      pluralDisplayName: "siteIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentSite,
    metadata: {
      apiName: "incidentSite",
      displayName: "incidentSite",
      pluralDisplayName: "incidentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "incidentId",
});

export const actionScheduleTreatmentTask = defineCreateObjectAction({
  objectType: objTreatmentTask,
  apiName: "schedule-treatment-task",
  displayName: "Schedule Treatment Task",
  description: "Creates a new treatment task and assigns it to a fumigation crew for a specified site.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernanceReview = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "escalate-governance-review",
  displayName: "Escalate Governance Review",
  description: "Flags a governance record for human-in-the-loop approval when the governor detects an escalation condition.",
  status: "active",
  parameterConfiguration: {
    governanceId: reqStr(),
    decisionOutcome: reqStr(),
    governorNodeId: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "fulfill-supply-order",
  displayName: "Fulfill Supply Order",
  description: "Marks a supply order as fulfilled and decrements inventory for the associated chemicals or equipment.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemCategory: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "report-safety-incident",
  displayName: "Report Safety Incident",
  description: "Logs a new safety or environmental incident against a treatment site with severity classification.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    severityLevel: reqInt(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyCrew = defineCreateObjectAction({
  objectType: objFumigationCrew,
  apiName: "certify-crew",
  displayName: "Certify Crew",
  description: "Updates a crew's certification status and records the inspection date upon regulatory review.",
  status: "active",
  parameterConfiguration: {
    crewId: reqStr(),
    crewName: reqStr(),
    certificationLevel: reqStr(),
    activeMemberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
