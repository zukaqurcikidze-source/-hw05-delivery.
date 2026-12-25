// delivery.js - ითვლის შეკვეთის მიტანის საფასურს და ბეჭდავს, უფასოა თუ არა მიტანა.
// Rules: მიტანა უფასოა წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის.
//        სხვა შემთხვევაში საფასურია 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

const FREE_FROM = 50;
const BASE_FEE = 3;
const FEE_PER_KM = 0.5;

// calculation
const regularFee = BASE_FEE + distanceKm * FEE_PER_KM;

// decision
let deliveryFee;
let reason;

if (isMember) {
  deliveryFee = 0;
  reason = 'რადგან წევრი ხარ';
} else if (orderTotal >= FREE_FROM) {
  deliveryFee = 0;
  reason = `რადგან შეკვეთა ${FREE_FROM} ლარს ან მეტს შეადგენს`;
} else {
  deliveryFee = regularFee;
  reason = `${distanceKm} კმ მანძილის გამო`;
}

const total = orderTotal + deliveryFee;

// result
if (deliveryFee === 0) {
  console.log(`შეკვეთა ${orderTotal} ლარია, მიტანა უფასოა ${reason}, სულ გადასახდელია ${total} ლარი.`);
} else {
  console.log(`შეკვეთა ${orderTotal} ლარია, მიტანა ღირს ${deliveryFee} ლარი ${reason}, სულ გადასახდელია ${total} ლარი.`);
}