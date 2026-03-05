import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import models from "@/lib/schema";

export async function GET() {
  await connectDB();

  const Patient = models.Patient;

  const now = new Date();
  const month = now.getMonth() + 1;

  let season = "Winter";
  if (month >= 3 && month <= 5) season = "Summer";     // March - May
  if (month >= 6 && month <= 8) season = "Rainy";      // June - Aug
  if (month >= 9 && month <= 11) season = "Winter";    // Sep - Nov

  // Fetch all patient bills
  const patients = await Patient.find({}, { bills: 1 });

  let usageMap = {}; 

  // Count usage of each medicine
  patients.forEach(patient => {
    patient.bills.forEach(bill => {
      bill.medicines.forEach(med => {
        const name = med.medicineName;
        if (!usageMap[name]) {
          usageMap[name] = { name, used: 0 };
        }
        usageMap[name].used += med.quantity;
      });
    });
  });

  // Convert to array
  const seasonalUsage = Object.values(usageMap)
    .sort((a, b) => b.used - a.used)   // highest used first
    .slice(0, 10);                     // top 10 medicines

  return NextResponse.json({
    season,
    medicines: seasonalUsage
  });
}
