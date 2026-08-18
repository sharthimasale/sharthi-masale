const batches = {
  "SM-MIR-26001": {
    product: "RED CHILLI POWDER",
    hindi: "लाल मिर्च पाउडर",
    pack: "100g",
    packed: "17-08-2026"
  },

  "SM-COR-26001": {
    product: "CORIANDER POWDER",
    hindi: "धनिया पाउडर",
    pack: "100g",
    packed: "17-08-2026"
  },

  "SM-HAL-26001": {
    product: "TURMERIC POWDER",
    hindi: "हल्दी पाउडर",
    pack: "100g",
    packed: "17-08-2026"
  }
};

function verifyBatch() {

  const input =
    document.getElementById("batch").value.trim().toUpperCase();

  const result =
    document.getElementById("result");

  if (!input) {
    result.textContent = "कृपया Batch Number डालें।";
    return;
  }

  const b = batches[input];

  if (b) {

    result.innerHTML =
      `✅ Batch verified — ${b.product} (${b.hindi}), ${b.pack}, Packed: ${b.packed}`;

  } else {

    result.innerHTML =
      "⚠️ यह Batch Number अभी verification database में नहीं मिला। पैकेट की फोटो और Batch Number के साथ हमसे संपर्क करें।";

  }
} 
