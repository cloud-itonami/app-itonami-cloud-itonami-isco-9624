export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9624" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-962-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.waterfirewoodcollectionscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9624" as const;
export const ONTOLOGY_DISPLAY_NAME = "Water & Firewood Collection Site Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 9624 water-and-firewood-collection-site scheduling, crew logistics coordination, and governor-gated actor decision pipelines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/water-firewood-collection-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionSite": "siteId",
  "CrewMember": "crewId",
  "CollectionTask": "taskId",
  "GovernorDecision": "decisionId",
  "SupplyLogisticsRecord": "logisticsId"
} as const;
export const ACTION_BINDINGS = {
  "approve-collection-task": {
    "objectType": "CollectionTask",
    "primaryKey": "taskId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "register-crew-member": {
    "objectType": "CrewMember",
    "primaryKey": "crewId"
  },
  "complete-supply-logistics": {
    "objectType": "SupplyLogisticsRecord",
    "primaryKey": "logisticsId"
  },
  "inspect-collection-site": {
    "objectType": "CollectionSite",
    "primaryKey": "siteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
