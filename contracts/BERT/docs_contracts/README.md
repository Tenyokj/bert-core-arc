# BERT Contract Reference

This is the current **source** reference for every Solidity file under `contracts/BERT`, including interfaces, deployers, libraries, enums and custom errors. Mocks, third-party packages and historical build artifacts are deliberately excluded. V2 includes shared identity/roles/revenue infrastructure, not just funding contracts.

## Start With The System

- [Architecture](../../../docs/ARCHITECTURE.md)
- [Current release / deployment boundary](../../../docs/CURRENT-RELEASE.md)
- [Authority map](../../../docs/AUTHORITY-MAP.md)
- [V2.4 revenue and custody](../../../docs/V2.4-PROTOCOL-REVENUE.md)
- [V4 specification](../../../docs/V4-SPONSORED-REQUESTS-SPEC.md)

## Reading This Reference

Each page preserves the current NatSpec, exact function signatures/modifiers, state declarations, structs, enums, imports, and complete ABI events/errors. Private helpers are included. Missing NatSpec is marked explicitly, not filled with guessed behavior. Follow source links for function bodies, guards, state transitions and transfer order. An interface describes an API, not an independently deployed implementation. V2 proxy governance, immutable V3 generations, immutable V4 orders and external verification trust must not be conflated.

## Keep It Current

From Core: `npm run compile`, then `node scripts/docs/generate-contract-reference.mjs`. CI/local drift check: `node scripts/docs/generate-contract-reference.mjs --check`. Generation refuses compiler input that differs from the current source, including comments. A new source file without a matching build fails rather than disappearing from the index. This is documentation generation, not a fresh test, Slither run or independent audit.

## V2

- [DAO/FundingPoolUpgradeable.sol](V2/DAO/FundingPoolUpgradeable.md)
- [DAO/GrantManagerUpgradeable.sol](V2/DAO/GrantManagerUpgradeable.md)
- [DAO/IdeaRegistryUpgradeable.sol](V2/DAO/IdeaRegistryUpgradeable.md)
- [DAO/ProtocolRevenueTreasury.sol](V2/DAO/ProtocolRevenueTreasury.md)
- [DAO/VotingSystemUpgradeable.sol](V2/DAO/VotingSystemUpgradeable.md)
- [extensions/PoPVerifierUpgradeable.sol](V2/extensions/PoPVerifierUpgradeable.md)
- [extensions/ReputationSystemUpgradeable.sol](V2/extensions/ReputationSystemUpgradeable.md)
- [extensions/Roles/RolesAwareUpgradeable.sol](V2/extensions/Roles/RolesAwareUpgradeable.md)
- [extensions/Roles/RolesRegistryUpgradeable.sol](V2/extensions/Roles/RolesRegistryUpgradeable.md)
- [extensions/VoterProgressionUpgradeable.sol](V2/extensions/VoterProgressionUpgradeable.md)
- [interfaces/ICommunityFactoryRegistry.sol](V2/interfaces/ICommunityFactoryRegistry.md)
- [interfaces/IFundingPool.sol](V2/interfaces/IFundingPool.md)
- [interfaces/IGrantManager.sol](V2/interfaces/IGrantManager.md)
- [interfaces/IHumanVerifier.sol](V2/interfaces/IHumanVerifier.md)
- [interfaces/IIdeaRegistry.sol](V2/interfaces/IIdeaRegistry.md)
- [interfaces/IProtocolRevenuePool.sol](V2/interfaces/IProtocolRevenuePool.md)
- [interfaces/IProtocolRevenueTreasury.sol](V2/interfaces/IProtocolRevenueTreasury.md)
- [interfaces/IReputationSystem.sol](V2/interfaces/IReputationSystem.md)
- [interfaces/IRoles.sol](V2/interfaces/IRoles.md)
- [interfaces/IVoterProgression.sol](V2/interfaces/IVoterProgression.md)
- [interfaces/IVotingSystem.sol](V2/interfaces/IVotingSystem.md)
- [utils/Errors.sol](V2/utils/Errors.md)
- [utils/IdeaStatus.sol](V2/utils/IdeaStatus.md)

## V3

- [V3/community/CommunityFactory.sol](V3/community/CommunityFactory.md)
- [V3/community/CommunityHub.sol](V3/community/CommunityHub.md)
- [V3/community/CommunitySnapshotHubDeployer.sol](V3/community/CommunitySnapshotHubDeployer.md)
- [V3/community/CommunityTreasury.sol](V3/community/CommunityTreasury.md)
- [V3/community/CommunityTreasuryDeployer.sol](V3/community/CommunityTreasuryDeployer.md)
- [V3/interfaces/ICommunityFactory.sol](V3/interfaces/ICommunityFactory.md)
- [V3/interfaces/ICommunityHub.sol](V3/interfaces/ICommunityHub.md)
- [V3/interfaces/ICommunityHubV31.sol](V3/interfaces/ICommunityHubV31.md)
- [V3/interfaces/ICommunityMembershipModule.sol](V3/interfaces/ICommunityMembershipModule.md)
- [V3/interfaces/ICommunityMembershipSnapshot.sol](V3/interfaces/ICommunityMembershipSnapshot.md)
- [V3/interfaces/ICommunityMembershipSnapshotProvenance.sol](V3/interfaces/ICommunityMembershipSnapshotProvenance.md)
- [V3/interfaces/ICommunityMilestoneManager.sol](V3/interfaces/ICommunityMilestoneManager.md)
- [V3/interfaces/ICommunityMilestoneTreasury.sol](V3/interfaces/ICommunityMilestoneTreasury.md)
- [V3/interfaces/ICommunityMilestoneVoting.sol](V3/interfaces/ICommunityMilestoneVoting.md)
- [V3/interfaces/ICommunityProposalModule.sol](V3/interfaces/ICommunityProposalModule.md)
- [V3/interfaces/ICommunitySnapshotHubDeployer.sol](V3/interfaces/ICommunitySnapshotHubDeployer.md)
- [V3/interfaces/ICommunityTrancheGovernance.sol](V3/interfaces/ICommunityTrancheGovernance.md)
- [V3/interfaces/ICommunityTreasury.sol](V3/interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityTreasuryDeployer.sol](V3/interfaces/ICommunityTreasuryDeployer.md)
- [V3/interfaces/ICommunityVotingModule.sol](V3/interfaces/ICommunityVotingModule.md)
- [V3/interfaces/ICommunityWinnerSnapshot.sol](V3/interfaces/ICommunityWinnerSnapshot.md)
- [V3/interfaces/IGlobalBertReserve.sol](V3/interfaces/IGlobalBertReserve.md)
- [V3/libraries/CommunityAdminActions.sol](V3/libraries/CommunityAdminActions.md)
- [V3/libraries/CommunityTypes.sol](V3/libraries/CommunityTypes.md)
- [V3/modules/CommunityMembershipModule.sol](V3/modules/CommunityMembershipModule.md)
- [V3/modules/CommunityMembershipSnapshotModule.sol](V3/modules/CommunityMembershipSnapshotModule.md)
- [V3/modules/CommunityMilestoneManager.sol](V3/modules/CommunityMilestoneManager.md)
- [V3/modules/CommunityProposalModule.sol](V3/modules/CommunityProposalModule.md)
- [V3/modules/CommunityVotingModule.sol](V3/modules/CommunityVotingModule.md)
- [V3/modules/CommunityWinnerSnapshot.sol](V3/modules/CommunityWinnerSnapshot.md)
- [V3/modules/deployers/CommunityMembershipModuleDeployer.sol](V3/modules/deployers/CommunityMembershipModuleDeployer.md)
- [V3/modules/deployers/CommunityMembershipSnapshotModuleDeployer.sol](V3/modules/deployers/CommunityMembershipSnapshotModuleDeployer.md)
- [V3/modules/deployers/CommunityMilestoneModuleDeployer.sol](V3/modules/deployers/CommunityMilestoneModuleDeployer.md)
- [V3/modules/deployers/CommunityProposalModuleDeployer.sol](V3/modules/deployers/CommunityProposalModuleDeployer.md)
- [V3/modules/deployers/CommunityVotingModuleDeployer.sol](V3/modules/deployers/CommunityVotingModuleDeployer.md)
- [V3/utils/CommunityErrors.sol](V3/utils/CommunityErrors.md)
- [V3/utils/CommunityOriginErrors.sol](V3/utils/CommunityOriginErrors.md)
- [V3/utils/CommunitySnapshotErrors.sol](V3/utils/CommunitySnapshotErrors.md)

## V4

- [V4/escrow/SponsoredMilestoneEscrow.sol](V4/escrow/SponsoredMilestoneEscrow.md)
- [V4/escrow/deployers/SponsoredEscrowDeployer.sol](V4/escrow/deployers/SponsoredEscrowDeployer.md)
- [V4/interfaces/ICommunityAdminNonce.sol](V4/interfaces/ICommunityAdminNonce.md)
- [V4/interfaces/IRevenueBeneficiarySource.sol](V4/interfaces/IRevenueBeneficiarySource.md)
- [V4/interfaces/ISponsoredCommunityConsent.sol](V4/interfaces/ISponsoredCommunityConsent.md)
- [V4/interfaces/ISponsoredCommunityRequest.sol](V4/interfaces/ISponsoredCommunityRequest.md)
- [V4/interfaces/ISponsoredCommunityRequestRegistry.sol](V4/interfaces/ISponsoredCommunityRequestRegistry.md)
- [V4/interfaces/ISponsoredFeeRouter.sol](V4/interfaces/ISponsoredFeeRouter.md)
- [V4/interfaces/ISponsoredJuryPolicy.sol](V4/interfaces/ISponsoredJuryPolicy.md)
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](V4/interfaces/ISponsoredMilestoneEscrow.md)
- [V4/interfaces/ISponsoredOrderDeployer.sol](V4/interfaces/ISponsoredOrderDeployer.md)
- [V4/interfaces/ISponsoredRequest.sol](V4/interfaces/ISponsoredRequest.md)
- [V4/interfaces/ISponsoredRequestRegistry.sol](V4/interfaces/ISponsoredRequestRegistry.md)
- [V4/interfaces/ISponsoredRevenueRequestRegistry.sol](V4/interfaces/ISponsoredRevenueRequestRegistry.md)
- [V4/libraries/V4Types.sol](V4/libraries/V4Types.md)
- [V4/policies/SponsoredCommunityConsent.sol](V4/policies/SponsoredCommunityConsent.md)
- [V4/policies/SponsoredJuryPolicy.sol](V4/policies/SponsoredJuryPolicy.md)
- [V4/policies/deployers/SponsoredJuryDeployer.sol](V4/policies/deployers/SponsoredJuryDeployer.md)
- [V4/requests/SponsoredCommunityRequest.sol](V4/requests/SponsoredCommunityRequest.md)
- [V4/requests/SponsoredCommunityRequestRegistry.sol](V4/requests/SponsoredCommunityRequestRegistry.md)
- [V4/requests/SponsoredRequest.sol](V4/requests/SponsoredRequest.md)
- [V4/requests/SponsoredRequestRegistry.sol](V4/requests/SponsoredRequestRegistry.md)
- [V4/requests/SponsoredRevenueRequestRegistry.sol](V4/requests/SponsoredRevenueRequestRegistry.md)
- [V4/revenue/SponsoredFeeRouter.sol](V4/revenue/SponsoredFeeRouter.md)
- [V4/utils/CommunityConsentErrors.sol](V4/utils/CommunityConsentErrors.md)
- [V4/utils/CommunityPolicyErrors.sol](V4/utils/CommunityPolicyErrors.md)
- [V4/utils/EscrowEnums.sol](V4/utils/EscrowEnums.md)
- [V4/utils/RequestEnums.sol](V4/utils/RequestEnums.md)
- [V4/utils/RevenueErrors.sol](V4/utils/RevenueErrors.md)
- [V4/utils/V4Errors.sol](V4/utils/V4Errors.md)
