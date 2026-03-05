import axios from "axios";

export async function GET() {

  const ENV_KEY = "ser.255QCub5s6M58jMPo8MHhB";

  try {

    const response = await axios.get(
      "https://api.flagsmith.com/api/v1/flags/",
      {
        headers: {
          "X-Environment-Key": ENV_KEY
        }
      }
    );

    const flags = response.data;

    const getFlag = (name) =>
      flags.find(f => f.feature.name === name)?.enabled || false;

    return Response.json({

      new_dashboard: getFlag("new_dashboard"),

      patient_module: getFlag("patient_module"),
      medicine_module: getFlag("medicine_module"),
      billing_module: getFlag("billing_module"),
      inventory_module: getFlag("inventory_module"),

      seasonal_medicines: getFlag("seasonal_medicines"),

      show_patients_card: getFlag("show_patients_card"),
      show_low_stock_card: getFlag("show_low_stock_card"),
      show_expiring_card: getFlag("show_expiring_card"),
      show_today_income: getFlag("show_today_income"),
      show_monthly_income: getFlag("show_monthly_income")

    });

  } catch (error) {

    return Response.json({
      new_dashboard:false,
      patient_module:false,
      medicine_module:false,
      billing_module:false,
      inventory_module:false
    });

  }
}