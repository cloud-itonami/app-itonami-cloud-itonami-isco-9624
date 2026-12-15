import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9624 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCollectionSite = defineObject({
  apiName: "CollectionSite",
  displayName: "Collection Site",
  pluralDisplayName: "Collection Sites",
  description: "A physical water or firewood collection site managed under the scheduling practice.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    latitude: dbl(),
    longitude: dbl(),
    capacityLiters: int(),
    isActive: bool(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual worker assigned to water-and-firewood collection duties under the governor-gated actor.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    displayName: str(),
    iscoCode: str(),
    certificationLevel: int(),
    maxDailyHours: int(),
    isActive: bool(),
    joinedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionTask = defineObject({
  apiName: "CollectionTask",
  displayName: "Collection Task",
  pluralDisplayName: "Collection Tasks",
  description: "A scheduled water or firewood collection assignment linking a crew member to a site.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    estimatedYield: dbl(),
    status: str(),
    governorApproved: bool(),
    siteId: str(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the WaterFirewoodGovernor during the :govern -> :decide pipeline stage.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    confidenceScore: dbl(),
    reasoningTrace: str(),
    requiresApproval: bool(),
    decidedAt: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyLogisticsRecord = defineObject({
  apiName: "SupplyLogisticsRecord",
  displayName: "Supply Logistics Record",
  pluralDisplayName: "Supply Logistics Records",
  description: "A logistics record tracking the movement and distribution of collected water or firewood supplies.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    originSiteId: str(),
    destinationZone: str(),
    quantity: dbl(),
    transportMode: str(),
    deliveredAt: ts(),
    isVerified: bool(),
    siteId: str(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteAssignedTasks = defineLink({
  apiName: "siteAssignedTasks",
  one: {
    object: objCollectionSite,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionTask,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionTask,
    metadata: {
      apiName: "crewMember",
      displayName: "crewMember",
      pluralDisplayName: "crewMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkTaskGovernedDecisions = defineLink({
  apiName: "taskGovernedDecisions",
  one: {
    object: objCollectionTask,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "task",
      displayName: "task",
      pluralDisplayName: "task",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkSiteSupplyRecords = defineLink({
  apiName: "siteSupplyRecords",
  one: {
    object: objCollectionSite,
    metadata: {
      apiName: "logisticsRecords",
      displayName: "logisticsRecords",
      pluralDisplayName: "logisticsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyLogisticsRecord,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkCrewOperatedLogistics = defineLink({
  apiName: "crewOperatedLogistics",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "logisticsRecords",
      displayName: "logisticsRecords",
      pluralDisplayName: "logisticsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyLogisticsRecord,
    metadata: {
      apiName: "crewMember",
      displayName: "crewMember",
      pluralDisplayName: "crewMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const actionApproveCollectionTask = defineCreateObjectAction({
  objectType: objCollectionTask,
  apiName: "approve-collection-task",
  displayName: "Approve Collection Task",
  description: "Sets governorApproved to true on a collection task after governor pipeline validation.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags a governor decision for human-in-the-loop review when confidenceScore is below threshold.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    confidenceScore: reqDbl(),
    reasoningTrace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCrewMember = defineCreateObjectAction({
  objectType: objCrewMember,
  apiName: "register-crew-member",
  displayName: "Register Crew Member",
  description: "Creates a new crew member record with ISCO-08 9624 certification and safety tier assignment.",
  status: "active",
  parameterConfiguration: {
    crewId: reqStr(),
    displayName: reqStr(),
    iscoCode: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSupplyLogistics = defineCreateObjectAction({
  objectType: objSupplyLogisticsRecord,
  apiName: "complete-supply-logistics",
  displayName: "Complete Supply Logistics",
  description: "Marks a supply logistics record as delivered and verified against the audit ledger.",
  status: "active",
  parameterConfiguration: {
    logisticsId: reqStr(),
    originSiteId: reqStr(),
    destinationZone: reqStr(),
    quantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInspectCollectionSite = defineCreateObjectAction({
  objectType: objCollectionSite,
  apiName: "inspect-collection-site",
  displayName: "Inspect Collection Site",
  description: "Updates the lastInspectedAt timestamp and re-validates site safety parameters.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
