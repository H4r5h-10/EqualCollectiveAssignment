import { createXRay } from "../xrayWrapper/index.js";

export function runDemo2Pipeline() {
  const xray = createXRay("fraud_detection_pipeline");
  xray.step("transaction_ingestion", {
    input: {
      transaction_id: "txn_9f2a77",
      user_id: "usr_4412",
      amount: 48750,
      currency: "INR",
      merchant: "QuickElectro Online",
      payment_method: "UPI",
      device_id: "dev_a9c13",
      ip_address: "103.21.88.42",
      timestamp: "2025-01-02T18:44:12Z",
    },
    output: {
      status: "ingested",
      normalized_amount_usd: 586.14,
      geo_location: "Mumbai, IN",
    },
    reasoning:
      "Transaction normalized and enriched with geo-IP and currency conversion",
  });
  xray.step("user_behavior_analysis", {
    input: {
      user_id: "usr_4412",
      lookback_window_days: 30,
    },
    output: {
      avg_transaction_amount: 3200,
      max_transaction_amount: 12500,
      typical_merchants: ["Swiggy", "Uber", "Amazon"],
      usual_hours: "09:00–23:00",
    },
    flags: [
      {
        type: "amount_anomaly",
        severity: "high",
        detail: "₹48,750 is 15x user's average spend",
      },
    ],
    reasoning:
      "Detected abnormal transaction size compared to historical behavior",
  });
  xray.step("device_and_location_check", {
    input: {
      device_id: "dev_a9c13",
      ip_address: "103.21.88.42",
    },
    output: {
      device_known: false,
      previous_devices_count: 2,
      ip_reputation: "clean",
      geo_mismatch: false,
    },
    edge_cases: [
      "User recently changed phone",
      "IP belongs to shared ISP NAT pool",
    ],
    reasoning: "New device detected but no strong IP risk indicators",
  });
  xray.step("merchant_risk_assessment", {
    input: {
      merchant: "QuickElectro Online",
      category: "Electronics",
    },
    output: {
      merchant_risk_score: 0.72,
      known_chargeback_rate: 0.18,
      merchant_age_days: 94,
    },
    flags: [
      {
        type: "merchant_risk",
        severity: "medium",
        detail: "High chargeback rate for a relatively new merchant",
      },
    ],
    reasoning:
      "Electronics category + new merchant + high ticket amount raises risk",
  });
  xray.step("llm_fraud_reasoning", {
    model: "gpt-4",
    prompt:
      "Given the transaction context, user history, device info, and merchant risk, assess likelihood of fraud and explain reasoning.",
    output: {
      fraud_probability: 0.81,
      explanation:
        "Transaction significantly deviates from user's normal spending behavior, involves a new device, high-risk merchant category, and unusually high amount. While IP reputation is clean, combined risk factors suggest elevated fraud likelihood.",
    },
    confidence: 0.88,
  });
  xray.step("policy_decision_engine", {
    input: {
      fraud_probability: 0.81,
      confidence: 0.88,
    },
    rules_evaluated: [
      {
        rule: "Block if fraud_probability >= 0.80",
        passed: true,
      },
      {
        rule: "Confidence must be >= 0.85",
        passed: true,
      },
    ],
    output: {
      decision: "BLOCK_AND_CHALLENGE",
      user_action_required: "OTP + biometric verification",
    },
    reasoning:
      "High confidence fraud signal triggered mandatory step-up authentication",
  });
  xray.step("edge_case_handling", {
    scenarios: [
      {
        case: "OTP delivery failure",
        fallback: "In-app push confirmation",
      },
      {
        case: "User offline",
        fallback: "Temporary hold for 30 minutes",
      },
      {
        case: "False positive appeal",
        fallback: "Manual review queue",
      },
    ],
    reasoning:
      "Prepared fallbacks to avoid blocking legitimate users unnecessarily",
  });
  xray.step("final_outcome", {
    result: {
      transaction_status: "HELD",
      resolution_path: "User verification pending",
    },
    audit_log_written: true,
    user_notified: true,
  });

  return xray.finish();
}
