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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-sur under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An incorporated operator (e.g. cloud-itonami-cofog-{code}, cloud-itonami-isco-{code}) seeking to enter Suriname's public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintCode: str(),
    incorporationDate: ts(),
    registrationStatus: str(),
    isEligibleForProcurement: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFact = defineObject({
  apiName: "RegulatoryFact",
  displayName: "Verified Regulatory Fact",
  pluralDisplayName: "Verified Regulatory Facts",
  description: "A single verified regulatory fact from an official Dutch-language primary source, grounded in Suriname's legal framework.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    sourceCitation: str(),
    englishGloss: str(),
    legalInstrument: str(),
    isVerified: bool(),
    verificationTimestamp: ts(),
    profileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry compliance workflow, from initial registration through contract award.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isInterruptible: bool(),
    estimatedDurationDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Market-Entry Compliance Governor",
  pluralDisplayName: "Market-Entry Compliance Governors",
  description: "The independent compliance governor actor that orchestrates market-entry workflows via a LangGraph StateGraph with interrupt-before-approval semantics.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    stateGraphVersion: str(),
    approvalGateEnabled: bool(),
    lastCompiledTimestamp: ts(),
    activeOperatorCount: int(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A record of a Suriname statute or decree relevant to market-entry compliance, including its publication details.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteName: str(),
    publicationDate: ts(),
    publicationNumber: str(),
    isInForce: bool(),
    factId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureProfile = defineObject({
  apiName: "CultureProfile",
  displayName: "Cultural & Language Profile",
  pluralDisplayName: "Cultural & Language Profiles",
  description: "Cultural and linguistic context profile for Suriname, capturing Dutch-language primacy and local business customs.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    iso3166Code: str(),
    officialLanguage: str(),
    colonialHeritage: str(),
    citationLanguagePolicy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorGovernedBy = defineLink({
  apiName: "operatorGovernedBy",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "governedOperators",
      displayName: "governedOperators",
      pluralDisplayName: "governedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryFactSupports = defineLink({
  apiName: "regulatoryFactSupports",
  one: {
    object: objRegulatoryFact,
    metadata: {
      apiName: "supportingFacts",
      displayName: "supportingFacts",
      pluralDisplayName: "supportingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "supportedStatute",
      displayName: "supportedStatute",
      pluralDisplayName: "supportedStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkPhaseAssignedToOperator = defineLink({
  apiName: "phaseAssignedToOperator",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "assignedPhases",
      displayName: "assignedPhases",
      pluralDisplayName: "assignedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "phaseOwner",
      displayName: "phaseOwner",
      pluralDisplayName: "phaseOwner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkGovernorEnforcesStatute = defineLink({
  apiName: "governorEnforcesStatute",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "enforcedStatutes",
      displayName: "enforcedStatutes",
      pluralDisplayName: "enforcedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "enforcingGovernor",
      displayName: "enforcingGovernor",
      pluralDisplayName: "enforcingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkCultureContextualizes = defineLink({
  apiName: "cultureContextualizes",
  one: {
    object: objCultureProfile,
    metadata: {
      apiName: "contextualizedFacts",
      displayName: "contextualizedFacts",
      pluralDisplayName: "contextualizedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryFact,
    metadata: {
      apiName: "contextualizingProfile",
      displayName: "contextualizingProfile",
      pluralDisplayName: "contextualizingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const actionRegisterOperatorKvk = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-kvk",
  displayName: "Register Operator with KVK",
  description: "Initiates Wet Kamers van Koophandel 1962 business registration for an operator entering the Suriname market.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintCode: reqStr(),
    incorporationDate: reqTs(),
    registrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRegulatoryFact = defineCreateObjectAction({
  objectType: objRegulatoryFact,
  apiName: "verify-regulatory-fact",
  displayName: "Verify Regulatory Fact",
  description: "Marks a regulatory fact as verified after direct fetching and reading from the official Dutch-language primary source.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    sourceCitation: reqStr(),
    englishGloss: reqStr(),
    legalInstrument: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions an operator's market-entry workflow to the next phase, respecting interrupt-before-approval gates.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isInterruptible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileGovernorGraph = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "compile-governor-graph",
  displayName: "Compile Governor State Graph",
  description: "Triggers operation/build -> g/state-graph -> g/compile-graph to recompile the LangGraph StateGraph.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    stateGraphVersion: reqStr(),
    approvalGateEnabled: reqBool(),
    lastCompiledTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRequestApproval = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "approve-request-approval",
  displayName: "Approve Interrupt Gate",
  description: "Resolves the :request-approval interrupt by granting or denying approval at the compliance gate.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    stateGraphVersion: reqStr(),
    approvalGateEnabled: reqBool(),
    lastCompiledTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateStatuteStatus = defineCreateObjectAction({
  objectType: objStatuteRecord,
  apiName: "update-statute-status",
  displayName: "Update Statute In-Force Status",
  description: "Updates whether a statute or decree is currently in force based on official publications.",
  status: "active",
  parameterConfiguration: {
    statuteId: reqStr(),
    statuteName: reqStr(),
    publicationDate: reqTs(),
    publicationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
