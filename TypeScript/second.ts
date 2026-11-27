type CardPayment = {
    type: "card";
    cardNumber: string;
    expiryDate: string;
    cvv: string;
};

type CashPayment = {
    type: "cash";
    deliveryAddress: string;
    changeFrom: number;
};

type OnlinePayment = {
    type: "online";
    walletId: string;
    email: string;
};

type PaymentMethod = CardPayment | CashPayment | OnlinePayment;

function isCardPayment(payment: PaymentMethod): payment is CardPayment {
    return payment.type === "card";
}

function isCashPayment(payment: PaymentMethod): payment is CashPayment {
    return payment.type === "cash";
}

function processPayment(payment: PaymentMethod): void {
    if (isCardPayment(payment)) {
        const lastFourDigits = payment.cardNumber.replace(/[\s-]/g, "").slice(-4);
        console.log(`Обработка карты: ****-****-****-${lastFourDigits}`);
    } else if (isCashPayment(payment)) {
        console.log(`Доставка по адресу: ${payment.deliveryAddress}. Нужна сдача с ${payment.changeFrom} руб.`);
    } else {
        console.log(`Оплата через кошелёк ${payment.walletId}. Подтверждение отправлено на ${payment.email}.`);
    }
}

const cardPayment: CardPayment = {
    type: "card",
    cardNumber: "1111-2222-3333-1234",
    expiryDate: "12/29",
    cvv: "123",
};

const cashPayment: CashPayment = {
    type: "cash",
    deliveryAddress: "ул. Ленина, 10",
    changeFrom: 2000,
};

const onlinePayment: OnlinePayment = {
    type: "online",
    walletId: "wallet-42",
    email: "buyer@example.com",
};

processPayment(cardPayment);
processPayment(cashPayment);
processPayment(onlinePayment);
