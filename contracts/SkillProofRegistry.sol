// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SkillProofRegistry {
    address public owner;
    enum ProofStatus { Pending, Verified, Revoked }
    struct Achievement {
        string proofId;
        address candidate;
        address issuer;
        string title;
        string category;
        string fileHash;
        string ipfsCid;
        ProofStatus status;
        uint256 createdAt;
        uint256 verifiedAt;
    }
    mapping(string => Achievement) private achievements;
    mapping(address => bool) public verifiedIssuers;
    event IssuerUpdated(address indexed issuer, bool authorized);
    event AchievementCreated(string proofId, address indexed candidate, string fileHash, string ipfsCid);
    event AchievementVerified(string proofId, address indexed issuer, uint256 verifiedAt);
    event AchievementRevoked(string proofId, address indexed issuer, uint256 revokedAt);
    modifier onlyOwner(){ require(msg.sender == owner, "Only owner"); _; }
    modifier onlyIssuer(){ require(verifiedIssuers[msg.sender], "Not verified issuer"); _; }
    constructor(){ owner = msg.sender; verifiedIssuers[msg.sender] = true; }
    function setIssuer(address issuer, bool authorized) external onlyOwner { verifiedIssuers[issuer] = authorized; emit IssuerUpdated(issuer, authorized); }
    function createAchievement(string memory proofId, address candidate, string memory title, string memory category, string memory fileHash, string memory ipfsCid) external {
        require(bytes(achievements[proofId].proofId).length == 0, "Proof exists");
        achievements[proofId] = Achievement(proofId, candidate, address(0), title, category, fileHash, ipfsCid, ProofStatus.Pending, block.timestamp, 0);
        emit AchievementCreated(proofId, candidate, fileHash, ipfsCid);
    }
    function verifyAchievement(string memory proofId) external onlyIssuer {
        Achievement storage a = achievements[proofId]; require(bytes(a.proofId).length > 0, "Not found"); require(a.status == ProofStatus.Pending, "Not pending");
        a.issuer = msg.sender; a.status = ProofStatus.Verified; a.verifiedAt = block.timestamp; emit AchievementVerified(proofId, msg.sender, block.timestamp);
    }
    function revokeAchievement(string memory proofId) external onlyIssuer {
        Achievement storage a = achievements[proofId]; require(bytes(a.proofId).length > 0, "Not found"); require(a.status == ProofStatus.Verified, "Not verified");
        a.status = ProofStatus.Revoked; emit AchievementRevoked(proofId, msg.sender, block.timestamp);
    }
    function getAchievement(string memory proofId) external view returns (Achievement memory) { require(bytes(achievements[proofId].proofId).length > 0, "Not found"); return achievements[proofId]; }
    function isVerified(string memory proofId) external view returns (bool) { return achievements[proofId].status == ProofStatus.Verified; }
}
