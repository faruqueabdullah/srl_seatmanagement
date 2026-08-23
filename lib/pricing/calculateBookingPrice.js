import { adminDb } from "@/firebase/admin/config";

// Calculate booking price

const calculateBookingPrices = async ({
  selectedShifts,
  lockerId,
}) => {
  
  const pricingRef = adminDb
    .collection("settings")
    .doc("pricing");

  const pricingSnap = await pricingRef.get();

  if (!pricingSnap.exists) {
    throw new Error("Pricing configuration not found");
  }

  const pricing = pricingSnap.data();

  const shiftPrices = pricing.shiftPrices || {};

  let shiftsAmount = 0;

  for (const shift of selectedShifts) {
    const price = shiftPrices[shift];

    if (price === undefined) {
      throw new Error(
        `Price not configured for shift: ${shift}`
      );
    }

    shiftsAmount += Number(price);
  }

  const lockerAmount = lockerId
    ? pricing.lockerPrice || 0
    : 0;

  const discount = 0;

  const totalAmount =
    shiftsAmount +
    lockerAmount -
    discount;

  return {
    shifts: shiftsAmount,
    locker: lockerAmount,
    discount,
    totalAmount,
  }

}

export default calculateBookingPrices

