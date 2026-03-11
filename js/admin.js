const admin = {
    init() {
        this.setupNavigation();
        this.renderAnnouncements();
        this.renderAdvisories();
        this.renderPrices();
        this.renderEvents();
        this.renderFeedback();
        this.setupForms();
    },

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        const sections = document.querySelectorAll('main section');

        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const target = item.dataset.section;

                // Update UI
                navItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                // Toggle Sections
                sections.forEach(s => {
                    if (s.id === target + 'Section') {
                        s.style.display = 'block';
                    } else {
                        s.style.display = 'none';
                    }
                });
            });
        });
    },

    setupForms() {
        // Announcement Form
        document.getElementById('announcementForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('annTitle').value;
            const category = document.getElementById('annCategory').value;
            const content = document.getElementById('annContent').value;

            DataManager.addAnnouncement({ title, category, content });
            e.target.reset();
            this.renderAnnouncements();
        });

        // Advisory Form
        document.getElementById('advisoryForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const crop = document.getElementById('advCrop').value;
            const tip = document.getElementById('advTip').value;

            DataManager.addAdvisory({ crop, tip });
            e.target.reset();
            this.renderAdvisories();
        });

        // Event Form
        document.getElementById('eventForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('evtTitle').value;
            const location = document.getElementById('evtLocation').value;
            const date = document.getElementById('evtDate').value;
            const description = document.getElementById('evtDesc').value;

            DataManager.addEvent({ title, location, date, description });
            e.target.reset();
            this.renderEvents();
        });
    },

    renderAnnouncements() {
        const list = document.getElementById('announcementList');
        const data = DataManager.getData(STORAGE_KEYS.ANNOUNCEMENTS);
        list.innerHTML = data.map(ann => `
            <div class="card">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;">
                    <span class="badge ${ann.category === 'Weather' ? 'badge-alert' : 'badge-info'}">${ann.category}</span>
                    <small style="color: grey">${ann.date}</small>
                </div>
                <h3 style="color: var(--primary); margin-bottom: 10px;">${ann.title}</h3>
                <p>${ann.content}</p>
                <button class="btn btn-danger" onclick="admin.deleteItem('${STORAGE_KEYS.ANNOUNCEMENTS}', ${ann.id})" style="margin-top: 15px; padding: 6px 12px; font-size: 0.8rem;">Delete</button>
            </div>
        `).join('');
    },

    renderAdvisories() {
        const list = document.getElementById('advisoryList');
        const data = DataManager.getData(STORAGE_KEYS.ADVISORIES);
        list.innerHTML = data.map(adv => `
            <div class="card" style="border-left: 5px solid var(--secondary);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                    <strong style="color: var(--secondary);">${adv.crop} Advisory</strong>
                    <small>${adv.date}</small>
                </div>
                <p>${adv.tip}</p>
                <button class="btn btn-danger" onclick="admin.deleteItem('${STORAGE_KEYS.ADVISORIES}', ${adv.id})" style="margin-top: 10px; padding: 5px 10px; font-size: 0.7rem;">Remove</button>
            </div>
        `).join('');
    },

    renderPrices() {
        const list = document.getElementById('priceList');
        const data = DataManager.getData(STORAGE_KEYS.PRICES);
        list.innerHTML = data.map((item, index) => `
            <tr>
                <td><input type="text" value="${item.crop}" class="form-input price-crop" style="padding: 5px;"></td>
                <td><input type="text" value="${item.price}" class="form-input price-value" style="padding: 5px;"></td>
                <td>
                    <select class="form-select price-trend" style="padding: 5px;">
                        <option value="up" ${item.trend === 'up' ? 'selected' : ''}>↑ Up</option>
                        <option value="down" ${item.trend === 'down' ? 'selected' : ''}>↓ Down</option>
                        <option value="stable" ${item.trend === 'stable' ? 'selected' : ''}>→ Stable</option>
                    </select>
                </td>
                <td><button class="btn btn-danger" onclick="admin.deletePriceRow(${index})" style="padding: 5px 10px;">X</button></td>
            </tr>
        `).join('');
    },

    addNewPriceRow() {
        const list = document.getElementById('priceList');
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" placeholder="Crop..." class="form-input price-crop" style="padding: 5px;"></td>
            <td><input type="text" placeholder="₹0.00" class="form-input price-value" style="padding: 5px;"></td>
            <td>
                <select class="form-select price-trend" style="padding: 5px;">
                    <option value="up">↑ Up</option>
                    <option value="down">↓ Down</option>
                    <option value="stable">→ Stable</option>
                </select>
            </td>
            <td><button class="btn btn-danger" onclick="this.closest('tr').remove()" style="padding: 5px 10px;">X</button></td>
        `;
        list.appendChild(tr);
    },

    saveAllPrices() {
        const rows = document.querySelectorAll('#priceList tr');
        const newPrices = [];
        rows.forEach((row, index) => {
            const crop = row.querySelector('.price-crop').value;
            const price = row.querySelector('.price-value').value;
            const trend = row.querySelector('.price-trend').value;
            if (crop && price) {
                newPrices.push({ id: index, crop, price, trend });
            }
        });
        DataManager.updatePrices(newPrices);
        alert('Market prices updated successfully!');
        this.renderPrices();
    },

    deletePriceRow(index) {
        const data = DataManager.getData(STORAGE_KEYS.PRICES);
        data.splice(index, 1);
        DataManager.saveData(STORAGE_KEYS.PRICES, data);
        this.renderPrices();
    },

    renderEvents() {
        const list = document.getElementById('eventList');
        const data = DataManager.getData(STORAGE_KEYS.EVENTS);
        list.innerHTML = data.map(evt => `
            <div class="card">
                <div style="display: flex; gap: 15px;">
                    <div style="background: var(--bg-color); padding: 10px; border-radius: 8px; text-align: center; min-width: 80px;">
                        <i class="fa-regular fa-calendar" style="font-size: 1.5rem; color: var(--primary);"></i>
                        <div style="font-size: 0.8rem; margin-top: 5px;">${evt.date}</div>
                    </div>
                    <div>
                        <h4 style="color: var(--primary-dark);">${evt.title}</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin: 5px 0;"><strong>Venue:</strong> ${evt.location}</p>
                        <p style="font-size: 0.9rem;">${evt.description}</p>
                    </div>
                </div>
                <button class="btn btn-danger" onclick="admin.deleteItem('${STORAGE_KEYS.EVENTS}', ${evt.id})" style="margin-top: 15px; padding: 5px 10px; font-size: 0.7rem;">Cancel Event</button>
            </div>
        `).join('');
    },

    renderFeedback() {
        const list = document.getElementById('feedbackList');
        const data = DataManager.getData(STORAGE_KEYS.MESSAGES);
        if (data.length === 0) {
            list.innerHTML = '<p class="card">No new messages from farmers.</p>';
            return;
        }
        list.innerHTML = data.map(msg => `
            <div class="card">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i class="fa-solid fa-circle-user" style="font-size: 2rem; color: var(--secondary);"></i>
                        <div>
                            <strong>${msg.farmer}</strong>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">${msg.date}</div>
                        </div>
                    </div>
                    <span class="badge badge-warning">${msg.status}</span>
                </div>
                <p style="background: #fdfdfd; padding: 15px; border-radius: 8px; border: 1px dashed #ddd;">
                    ${msg.message}
                </p>
                <div style="margin-top: 15px; display: flex; gap: 10px;">
                    <button class="btn btn-primary" style="padding: 8px 15px; font-size: 0.8rem;">Reply</button>
                    <button class="btn btn-secondary" onclick="admin.deleteItem('${STORAGE_KEYS.MESSAGES}', ${msg.id})" style="padding: 8px 15px; font-size: 0.8rem;">Archive</button>
                </div>
            </div>
        `).join('');
    },

    deleteItem(key, id) {
        if (confirm('Are you sure you want to delete this?')) {
            DataManager.deleteItem(key, id);
            this.init(); // Refresh all
        }
    }
};

document.addEventListener('DOMContentLoaded', () => admin.init());
