// ==========================================
// ZAIQA-E-SWAT CONFIGURATION
// ==========================================
// Yahan aap asani se items, prices, aur bank details tabdeel kar sakte hain.

window.restaurantConfig = {
    whatsappNumber: "923XXXXXXXXX", // Apna WhatsApp number yahan likhein (country code ke sath, bina + ke)
    deliveryCharges: 100, // Delivery charges
    
    // Payment Details
    easyPaisa: {
        title: "EasyPaisa",
        accountNo: "03XX-XXXXXXX",
        accountTitle: "Zaiqa-e-Swat"
    },
    jazzCash: {
        title: "JazzCash",
        accountNo: "03XX-XXXXXXX",
        accountTitle: "Zaiqa-e-Swat"
    },
    bankAccount: {
        title: "Meezan Bank",
        accountNo: "01234567891234",
        accountTitle: "Zaiqa-e-Swat"
    }
};

window.menuData = [
    // --- PIRZI FOOD (PIZZAS) ---
    {
        id: 1,
        category: "Pirzi Food (Pizza)",
        name: "Zaiqa Special Chicken Fajita",
        price: 850,
        description: "Special chicken fajita chunks, olives, mushrooms, aur humari secret Zaiqa sauce."
    },
    {
        id: 2,
        category: "Pirzi Food (Pizza)",
        name: "BBQ Tikka Pizza",
        price: 800,
        description: "Classic chicken tikka aur smoky BBQ sauce, cheese se bharpoor."
    },
    {
        id: 3,
        category: "Pirzi Food (Pizza)",
        name: "Cheese Lover Margherita",
        price: 700,
        description: "Sirf extra cheese walon ke liye! Premium Mozzarella aur Cheddar ka maza."
    },
    
    // --- FAST FOOD ---
    {
        id: 4,
        category: "Fast Food",
        name: "Crispy Zinger Burger",
        price: 350,
        description: "Crispy fried chicken thigh masalay dar, fresh lettuce aur mayo ke sath."
    },
    {
        id: 5,
        category: "Fast Food",
        name: "Double Beef Smash Burger",
        price: 450,
        description: "Double beef patties, melted cheese aur jalapeños ke sath jabardast maza."
    },
    {
        id: 6,
        category: "Fast Food",
        name: "Zaiqa Loaded Fries",
        price: 300,
        description: "Crispy french fries par melted cheese, chicken chunks, aur sauces."
    },
    
    // --- TRADITIONAL & SIDES ---
    {
        id: 7,
        category: "Traditional & Sides",
        name: "Chicken Karahi (Half)",
        price: 1200,
        description: "Riwayati Peshawari style chicken karahi fresh tamatar mein bani hui."
    },
    {
        id: 8,
        category: "Traditional & Sides",
        name: "Spicy Hot Wings (10 pcs)",
        price: 400,
        description: "Mazedar aur masaledar buffalo sauce mein dube hue wings."
    },
    
    // --- DRINKS ---
    {
        id: 9,
        category: "Cold Drinks",
        name: "Mint Margarita",
        price: 250,
        description: "Taaza podina, lemoo aur sprite ka thanda thar maza."
    },
    {
        id: 10,
        category: "Cold Drinks",
        name: "Soft Drink (Half Liter)",
        price: 100,
        description: "Coke, Sprite, ya Fanta thandi botal."
    }
];
