const farmer = {
    init() {
        this.renderUser();
        this.renderAnnouncements();
        this.renderAdvisories();
        this.renderPrices();
        this.renderEvents();
        this.setupForms();
    },

    renderUser() {
        const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER));
        if (user) {
            document.getElementById('farmerNameDisplay').innerHTML = `Welcome, <strong>${user.name}</strong>`;
        }
    },

    renderAnnouncements() {
        const list = document.getElementById('annFeed');
        const data = DataManager.getData(STORAGE_KEYS.ANNOUNCEMENTS);
        if (data.length === 0) {
            list.innerHTML = '<div class="card">No new announcements today.</div>';
            return;
        }
        list.innerHTML = data.map(ann => `
            <div class="card" style="border-left: 5px solid ${ann.category === 'Weather' ? '#ef4444' : 'var(--primary)'}">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span class="badge ${ann.category === 'Weather' ? 'badge-alert' : 'badge-info'}">${ann.category}</span>
                    <small>${ann.date}</small>
                </div>
                <h3>${ann.title}</h3>
                <p style="margin-top: 10px;">${ann.content}</p>
            </div>
        `).join('');
    },

    renderAdvisories() {
        const list = document.getElementById('advFeed');
        const data = DataManager.getData(STORAGE_KEYS.ADVISORIES);
        if (data.length === 0) {
            list.innerHTML = '<div class="card">No crop advisories yet.</div>';
            return;
        }
        list.innerHTML = data.map(adv => `
            <div class="card" style="border-left: 5px solid var(--secondary);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <strong style="color: var(--secondary); font-size: 1.1rem;"><i class="fa-solid fa-leaf"></i> ${adv.crop} Advisory</strong>
                    <small>${adv.date}</small>
                </div>
                <p style="font-size: 1.05rem;">${adv.tip}</p>
                <div style="margin-top:10px; text-align:right;">
                    <button class="btn btn-secondary" style="padding: 5px 12px; font-size: 0.8rem; background: var(--bg-color); color: var(--secondary);">Read More</button>
                </div>
            </div>
        `).join('');
    },

    renderPrices() {
        const list = document.getElementById('priceRows');
        const data = DataManager.getData(STORAGE_KEYS.PRICES);
        list.innerHTML = data.map(item => `
            <tr>
                <td><strong>${item.crop}</strong></td>
                <td><span style="font-size: 1.1rem; font-weight: 600;">${item.price}</span></td>
                <td><span class="trend-${item.trend}">${this.getTrendIcon(item.trend)}</span></td>
            </tr>
        `).join('');
    },

    getTrendIcon(trend) {
        if (trend === 'up') return '↑ High';
        if (trend === 'down') return '↓ Low';
        return '→ Stable';
    },

    renderEvents() {
        const list = document.getElementById('eventFeed');
        const data = DataManager.getData(STORAGE_KEYS.EVENTS);
        if (data.length === 0) {
            list.innerHTML = '<div class="card">No training programs scheduled.</div>';
            return;
        }
        list.innerHTML = data.map(evt => `
            <div class="card" style="background: #fffcf0; border: 1px solid #ffeeba;">
                <div style="display: flex; gap: 15px;">
                    <div style="background: var(--accent); color: #000; padding: 10px; border-radius: 8px; text-align: center; min-width: 70px;">
                        <i class="fa-solid fa-calendar-day" style="font-size: 1.4rem;"></i>
                        <div style="font-size: 0.75rem; margin-top: 5px; font-weight: 700;">${evt.date}</div>
                    </div>
                    <div>
                        <h4 style="color: #7d5a00;">${evt.title}</h4>
                        <div style="font-size: 0.9rem; margin: 4px 0;"><i class="fa-solid fa-location-dot"></i> <strong>Location:</strong> ${evt.location}</div>
                        <p style="font-size: 0.9rem; line-height: 1.4;">${evt.description}</p>
                    </div>
                </div>
                <button class="btn btn-primary" style="margin-top: 15px; width: 100%; font-size: 0.9rem; background: #967000; border:none;">Register Interest</button>
            </div>
        `).join('');
    },

    setupForms() {
        document.getElementById('farmerMessageForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const message = document.getElementById('farmerMsg').value;
            const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER));

            DataManager.addMessage({
                farmer: user ? user.name : 'Unknown Farmer',
                message: message
            });

            alert('Your message has been sent to the FPO Office! Someone will contact you soon.');
            e.target.reset();
        });
    }
};

document.addEventListener('DOMContentLoaded', () => farmer.init());
