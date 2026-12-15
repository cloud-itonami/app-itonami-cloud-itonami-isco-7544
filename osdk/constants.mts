export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7544" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-754-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pestweedcontrolschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7544" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pest & Weed Control Scheduling Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for fumigation and pest/weed-control crew scheduling, site logistics, and governor-gated operational governance under ISCO-08 code 7544." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pest-weed-control-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FumigationCrew": "crewId",
  "TreatmentSite": "siteId",
  "TreatmentTask": "taskId",
  "SupplyOrder": "orderId",
  "GovernanceRecord": "governanceId",
  "SafetyIncident": "incidentId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-treatment-task": {
    "objectType": "TreatmentTask",
    "primaryKey": "taskId"
  },
  "escalate-governance-review": {
    "objectType": "GovernanceRecord",
    "primaryKey": "governanceId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "report-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "incidentId"
  },
  "certify-crew": {
    "objectType": "FumigationCrew",
    "primaryKey": "crewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
