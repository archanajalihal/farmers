/**
 * Data Management Layer for FPO Platform
 * Acts as a mock database using LocalStorage
 */

const STORAGE_KEYS = {
    ANNOUNCEMENTS: 'fpo_announcements',
    ADVISORIES: 'fpo_advisories',
    PRICES: 'fpo_prices',
    EVENTS: 'fpo_events',
    MESSAGES: 'fpo_messages',
    USER: 'fpo_current_user'
};

// Default Sample Data
const DEFAULT_DATA = {
    ANNOUNCEMENTS: [
        { id: 1, date: '2024-03-11', category: 'General', title: 'New Seed Subsidy Scheme', content: 'The government has announced a 50% subsidy on hybrid seeds for this season.' },
        { id: 2, date: '2024-03-10', category: 'General', title: 'Annual General Meeting', content: 'FPO members are invited to the AGM on March 25th at the community hall.' }
    ],
    ADVISORIES: [
        { id: 1, date: '2024-03-11', crop: 'Wheat', tip: 'Apply final irrigation at the grain filling stage for better yield.' },
        { id: 2, date: '2024-03-09', crop: 'Mustard', tip: 'Check for aphid attack. Spray Neem oil if visible.' }
    ],
    PRICES: [
        { id: 1, crop: 'Wheat', price: '₹2,275/q', trend: 'up' },
        { id: 2, crop: 'Paddy', price: '₹2,183/q', trend: 'stable' },
        { id: 3, crop: 'Mustard', price: '₹5,650/q', trend: 'down' },
        { id: 4, crop: 'Soybean', price: '₹4,400/q', trend: 'up' }
    ],
    EVENTS: [
        { id: 1, date: '2024-03-15', location: 'FPO Office', title: 'Organic Farming Workshop', description: 'Learn how to make Vermicompost and Jivamrit at home.' },
        { id: 2, date: '2024-03-20', location: 'Model Farm', title: 'Drip Irrigation Demo', description: 'Live demonstration of high-efficiency irrigation systems.' }
    ],
    MESSAGES: [
        { id: 1, farmer: 'Ramesh Singh', date: '2024-03-10', message: 'I need information about the soil testing center nearest to me.', status: 'pending' }
    ]
};

const DataManager = {
    // Initialization
    init() {
        if (!localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS)) {
            localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(DEFAULT_DATA.ANNOUNCEMENTS));
            localStorage.setItem(STORAGE_KEYS.ADVISORIES, JSON.stringify(DEFAULT_DATA.ADVISORIES));
            localStorage.setItem(STORAGE_KEYS.PRICES, JSON.stringify(DEFAULT_DATA.PRICES));
            localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(DEFAULT_DATA.EVENTS));
            localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(DEFAULT_DATA.MESSAGES));
        }
    },

    // Generic Getter
    getData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    },

    // Generic Setter
    saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // Specialized Methods
    addAnnouncement(item) {
        const items = this.getData(STORAGE_KEYS.ANNOUNCEMENTS);
        item.id = Date.now();
        item.date = new Date().toISOString().split('T')[0];
        items.unshift(item);
        this.saveData(STORAGE_KEYS.ANNOUNCEMENTS, items);
    },

    addAdvisory(item) {
        const items = this.getData(STORAGE_KEYS.ADVISORIES);
        item.id = Date.now();
        item.date = new Date().toISOString().split('T')[0];
        items.unshift(item);
        this.saveData(STORAGE_KEYS.ADVISORIES, items);
    },

    updatePrices(newPrices) {
        this.saveData(STORAGE_KEYS.PRICES, newPrices);
    },

    addEvent(item) {
        const items = this.getData(STORAGE_KEYS.EVENTS);
        item.id = Date.now();
        items.push(item);
        this.saveData(STORAGE_KEYS.EVENTS, items);
    },

    addMessage(msg) {
        const items = this.getData(STORAGE_KEYS.MESSAGES);
        msg.id = Date.now();
        msg.date = new Date().toISOString().split('T')[0];
        msg.status = 'pending';
        items.unshift(msg);
        this.saveData(STORAGE_KEYS.MESSAGES, items);
    },

    deleteItem(key, id) {
        const items = this.getData(key);
        const filtered = items.filter(item => item.id != id);
        this.saveData(key, filtered);
    }
};

DataManager.init();
