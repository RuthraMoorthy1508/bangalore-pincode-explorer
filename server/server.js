import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const BANGALORE_KEYWORDS = [
  "bangalore",
  "bengaluru",
  "bengaluru urban",
  "bangalore urban"
];

function isBangalore(record) {
  const values = [
    record.District,
    record.Division,
    record.Region,
    record.State,
    record.Block
  ]
    .filter(Boolean)
    .map((value) => String(value).toLowerCase());

  return values.some((value) =>
    BANGALORE_KEYWORDS.some((keyword) => value.includes(keyword))
  );
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/pincode/:pincode", async (req, res) => {
  const { pincode } = req.params;

  if (!/^\d{6}$/.test(pincode)) {
    return res.status(400).json({
      message: "Please enter a valid 6-digit PIN code."
    });
  }

  try {
    const response = await fetch(
      `https://api.postalpincode.in/pincode/${pincode}`
    );

    if (!response.ok) {
      return res.status(502).json({
        message: "Unable to reach the PIN code service."
      });
    }

    const data = await response.json();
    const result = data?.[0];

    if (!result || result.Status !== "Success" || !Array.isArray(result.PostOffice)) {
      return res.status(404).json({
        message: "No area/post-office information found for this PIN code."
      });
    }

    const bangaloreOffices = result.PostOffice.filter(isBangalore);

    if (bangaloreOffices.length === 0) {
      return res.status(404).json({
        message: "This PIN code is not listed as a Bangalore/Bengaluru location."
      });
    }

    const areas = bangaloreOffices.map((office) => ({
      name: office.Name,
      branchType: office.BranchType,
      deliveryStatus: office.DeliveryStatus,
      district: office.District,
      division: office.Division,
      region: office.Region,
      state: office.State,
      pincode: office.Pincode
    }));

    return res.json({
      pincode,
      count: areas.length,
      areas
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Something went wrong while searching the PIN code."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
