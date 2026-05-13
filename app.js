// Data Storage
let properties = [];
let tenants = [];
let rentPayments = [];
let activities = [];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    initializeNavigation();
    updateDashboard();
    displayCurrentDate();
});

// Display Current Date
function displayCurrentDate() {
    const dateEl = document.getElementById('currentDate');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.textContent = new Date().toLocaleDateString('en-IN', options);
}

// Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(pageName + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Load page-specific data
    if (pageName === 'properties') renderProperties();
    if (pageName === 'tenants') renderTenants();
    if (pageName === 'rent') renderRentPayments();
    if (pageName === 'reports') renderReports();
}

// Load Sample Data
function loadData() {
    properties = [
        {
            id: 1,
            name: 'Sunrise House',
            type: 'house',
            address: '45, Park Street, Mumbai',
            totalRooms: 3,
            monthlyRent: 15000,
            amenities: ['Parking', 'Garden'],
            status: 'occupied'
        },
        {
            id: 2,
            name: 'Green Valley Apartment',
            type: 'apartment',
            address: 'Block A, Sector 15, Delhi',
            floor: 3,
            unitNumber: 'A-301',
            monthlyRent: 12000,
            maintenance: 2000,
            amenities: ['Lift', 'Security', 'Gym'],
            status: 'occupied'
        },
        {
            id: 3,
            name: 'Student PG',
            type: 'pg',
            address: 'Near College Road, Pune',
            gender: 'mixed',
            mealsIncluded: 'yes',
            rooms: [
                { name: 'Room A', beds: 3, bedRent: 4500, occupiedBeds: [1, 2] },
                { name: 'Room B', beds: 2, bedRent: 5000, occupiedBeds: [1] }
            ],
            amenities: ['WiFi', 'Meals', 'Laundry'],
            status: 'partial'
        }
    ];
    
    tenants = [
        {
            id: 1,
            name: 'Rahul Sharma',
            phone: '9876543210',
            email: 'rahul@email.com',
            propertyId: 1,
            unit: 'Full House',
            monthlyRent: 15000,
            deposit: 30000,
            leaseStart: '2024-01-15',
            status: 'active'
        },
        {
            id: 2,
            name: 'Priya Patel',
            phone: '9876543211',
            email: 'priya@email.com',
            propertyId: 2,
            unit: 'A-301',
            monthlyRent: 14000,
            deposit: 28000,
            leaseStart: '2024-02-01',
            status: 'active'
        },
        {
            id: 3,
            name: 'Amit Kumar',
            phone: '9876543212',
            propertyId: 3,
            unit: 'Room A - Bed 1',
            monthlyRent: 4500,
            deposit: 9000,
            leaseStart: '2024-03-01',
            status: 'active'
        },
        {
            id: 4,
            name: 'Sneha Reddy',
            phone: '9876543213',
            propertyId: 3,
            unit: 'Room A - Bed 2',
            monthlyRent: 4500,
            deposit: 9000,
            leaseStart: '2024-03-01',
            status: 'active'
        }
    ];
    
    const currentMonth = new Date().toISOString().slice(0, 7);
    rentPayments = [
        { id: 1, tenantId: 1, amount: 15000, month: currentMonth, date: '2025-01-05', status: 'paid', mode: 'UPI' },
        { id: 2, tenantId: 2, amount: 14000, month: currentMonth, date: '2025-01-07', status: 'paid', mode: 'Bank Transfer' },
        { id: 3, tenantId: 3, amount: 4500, month: currentMonth, dueDate: '2025-01-10', status: 'pending' },
        { id: 4, tenantId: 4, amount: 4500, month: currentMonth, dueDate: '2025-01-10', status: 'pending' }
    ];
    
    activities = [
        { type: 'payment', text: 'Rahul Sharma paid ₹15,000', time: '2 hours ago' },
        { type: 'tenant', text: 'New tenant Sneha Reddy added', time: '1 day ago' },
        { type: 'property', text: 'Student PG property added', time: '3 days ago' }
    ];
}

// Update Dashboard
function updateDashboard() {
    document.getElementById('totalProperties').textContent = properties.length;
    document.getElementById('activeTenants').textContent = tenants.filter(t => t.status === 'active').length;
    
    const totalRevenue = rentPayments
        .filter(r => r.status === 'paid')
        .reduce((sum, r) => sum + r.amount, 0);
    document.getElementById('monthlyRevenue').textContent = '₹' + totalRevenue.toLocaleString('en-IN');
    
    const totalBeds = properties.filter(p => p.type === 'pg')
        .reduce((sum, p) => sum + p.rooms.reduce((s, r) => s + r.beds, 0), 0);
    const occupiedBeds = properties.filter(p => p.type === 'pg')
        .reduce((sum, p) => sum + p.rooms.reduce((s, r) => s + r.occupiedBeds.length, 0), 0);
    
    const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 80;
    document.getElementById('occupancyRate').textContent = occupancyRate + '%';
    
    renderActivities();
}

function renderActivities() {
    const container = document.querySelector('.activity-list');
    container.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon ${activity.type}">
                <i class="fas fa-${activity.type === 'payment' ? 'rupee-sign' : activity.type === 'tenant' ? 'user' : 'building'}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}


// Render Properties
function renderProperties() {
    const grid = document.getElementById('propertiesGrid');
    const filteredProperties = getFilteredProperties();
    
    grid.innerHTML = filteredProperties.map(property => {
        const stats = getPropertyStats(property);
        return `
            <div class="property-card" onclick="showPropertyDetails(${property.id})">
                <div class="property-header">
                    <span class="property-type-badge">${getPropertyTypeLabel(property.type)}</span>
                    <h3 class="property-name">${property.name}</h3>
                    <p class="property-address">${property.address}</p>
                </div>
                <div class="property-body">
                    <div class="property-stats">
                        <div class="stat">
                            <div class="stat-value">${stats.units}</div>
                            <div class="stat-label">Units</div>
                        </div>
                        <div class="stat">
                            <div class="stat-value">${stats.occupied}</div>
                            <div class="stat-label">Occupied</div>
                        </div>
                        <div class="stat">
                            <div class="stat-value">${stats.vacant}</div>
                            <div class="stat-label">Vacant</div>
                        </div>
                    </div>
                    <div class="property-rent">
                        <div>
                            <div class="rent-amount">₹${stats.rent.toLocaleString('en-IN')}</div>
                            <div style="font-size: 0.75rem; color: #64748b;">${property.type === 'pg' ? 'per bed' : '/month'}</div>
                        </div>
                        <div class="property-actions">
                            <button class="icon-btn" onclick="event.stopPropagation(); editProperty(${property.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="icon-btn danger" onclick="event.stopPropagation(); deleteProperty(${property.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getFilteredProperties() {
    const typeFilter = document.getElementById('propertyTypeFilter').value;
    const searchTerm = document.getElementById('propertySearch').value.toLowerCase();
    
    return properties.filter(p => {
        const matchesType = typeFilter === 'all' || p.type === typeFilter;
        const matchesSearch = p.name.toLowerCase().includes(searchTerm) || 
                             p.address.toLowerCase().includes(searchTerm);
        return matchesType && matchesSearch;
    });
}

function filterProperties() {
    renderProperties();
}

function getPropertyStats(property) {
    if (property.type === 'pg') {
        const totalBeds = property.rooms.reduce((sum, r) => sum + r.beds, 0);
        const occupiedBeds = property.rooms.reduce((sum, r) => sum + r.occupiedBeds.length, 0);
        const avgRent = property.rooms.reduce((sum, r) => sum + r.bedRent, 0) / property.rooms.length;
        return { units: totalBeds, occupied: occupiedBeds, vacant: totalBeds - occupiedBeds, rent: Math.round(avgRent) };
    }
    return { units: 1, occupied: 1, vacant: 0, rent: property.monthlyRent };
}

function getPropertyTypeLabel(type) {
    const labels = { house: 'House', apartment: 'Apartment', pg: 'PG/Hostel' };
    return labels[type] || type;
}

// Render Tenants
function renderTenants() {
    const tbody = document.getElementById('tenantsTableBody');
    const filteredTenants = getFilteredTenants();
    
    tbody.innerHTML = filteredTenants.map(tenant => {
        const property = properties.find(p => p.id === tenant.propertyId);
        return `
            <tr>
                <td><strong>${tenant.name}</strong></td>
                <td>${tenant.phone}</td>
                <td>${property ? property.name + ' - ' + tenant.unit : 'N/A'}</td>
                <td>₹${tenant.monthlyRent.toLocaleString('en-IN')}</td>
                <td><span class="status-badge ${tenant.status}">${tenant.status}</span></td>
                <td>
                    <button class="icon-btn" onclick="editTenant(${tenant.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="icon-btn danger" onclick="deleteTenant(${tenant.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function getFilteredTenants() {
    const statusFilter = document.getElementById('tenantStatusFilter').value;
    const searchTerm = document.getElementById('tenantSearch').value.toLowerCase();
    
    return tenants.filter(t => {
        const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
        const matchesSearch = t.name.toLowerCase().includes(searchTerm) || 
                             t.phone.includes(searchTerm);
        return matchesStatus && matchesSearch;
    });
}

function filterTenants() {
    renderTenants();
}


// Render Rent Payments
function renderRentPayments() {
    const tbody = document.getElementById('rentTableBody');
    const filteredPayments = getFilteredRentPayments();
    
    tbody.innerHTML = filteredPayments.map(payment => {
        const tenant = tenants.find(t => t.id === payment.tenantId);
        const property = tenant ? properties.find(p => p.id === tenant.propertyId) : null;
        return `
            <tr>
                <td><strong>${tenant ? tenant.name : 'N/A'}</strong></td>
                <td>${property ? property.name : 'N/A'}</td>
                <td>₹${payment.amount.toLocaleString('en-IN')}</td>
                <td>${payment.dueDate || payment.date}</td>
                <td><span class="status-badge ${payment.status}">${payment.status}</span></td>
                <td>
                    ${payment.status !== 'paid' ? `
                        <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.75rem;" 
                                onclick="markAsPaid(${payment.id})">
                            Mark Paid
                        </button>
                    ` : `
                        <button class="btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.75rem;" 
                                onclick="printReceipt(${payment.id})">
                            <i class="fas fa-print"></i> Receipt
                        </button>
                    `}
                </td>
            </tr>
        `;
    }).join('');
}

function getFilteredRentPayments() {
    const statusFilter = document.getElementById('rentStatusFilter').value;
    
    return rentPayments.filter(r => {
        return statusFilter === 'all' || r.status === statusFilter;
    });
}

function filterRentPayments() {
    renderRentPayments();
}

function markAsPaid(paymentId) {
    const payment = rentPayments.find(r => r.id === paymentId);
    if (payment) {
        payment.status = 'paid';
        payment.date = new Date().toISOString().split('T')[0];
        
        const tenant = tenants.find(t => t.id === payment.tenantId);
        addActivity('payment', `${tenant.name} paid ₹${payment.amount.toLocaleString('en-IN')}`);
        
        renderRentPayments();
        updateDashboard();
    }
}

function printReceipt(paymentId) {
    const payment = rentPayments.find(r => r.id === paymentId);
    const tenant = tenants.find(t => t.id === payment.tenantId);
    const property = tenant ? properties.find(p => p.id === tenant.propertyId) : null;
    
    const receipt = `
RENT RECEIPT
=============
Date: ${payment.date}
Receipt No: RCP-${payment.id}

Received from: ${tenant.name}
Property: ${property.name}
Unit: ${tenant.unit}

Amount: ₹${payment.amount.toLocaleString('en-IN')}
Payment Mode: ${payment.mode || 'Cash'}

For month: ${payment.month}

_____________________
Landlord Signature
    `;
    
    alert(receipt);
}

// Modal Functions
function showAddPropertyModal() {
    document.getElementById('propertyForm').reset();
    document.getElementById('addPropertyModal').classList.add('active');
}

function showAddTenantModal() {
    const form = document.getElementById('tenantForm');
    form.reset();
    
    const propertySelect = document.getElementById('tenantProperty');
    propertySelect.innerHTML = '<option value="">Select Property</option>' + 
        properties.map(p => `<option value="${p.id}">${p.name} (${getPropertyTypeLabel(p.type)})</option>`).join('');
    
    document.getElementById('addTenantModal').classList.add('active');
}

function showCollectRentModal() {
    const form = document.getElementById('rentForm');
    form.reset();
    
    const tenantSelect = document.getElementById('rentTenant');
    tenantSelect.innerHTML = '<option value="">Select Tenant</option>' + 
        tenants.filter(t => t.status === 'active').map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    
    document.getElementById('rentDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('rentMonth').value = new Date().toISOString().slice(0, 7);
    
    document.getElementById('collectRentModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function loadTenantRentDetails() {
    const tenantId = parseInt(document.getElementById('rentTenant').value);
    const tenant = tenants.find(t => t.id === tenantId);
    if (tenant) {
        document.getElementById('rentAmount').value = tenant.monthlyRent;
    }
}

function loadPropertyUnits() {
    const propertyId = parseInt(document.getElementById('tenantProperty').value);
    const property = properties.find(p => p.id === propertyId);
    const unitSelect = document.getElementById('tenantUnit');
    
    if (!property) {
        unitSelect.innerHTML = '<option value="">Select Unit/Bed</option>';
        return;
    }
    
    if (property.type === 'pg') {
        const units = [];
        property.rooms.forEach(room => {
            for (let i = 1; i <= room.beds; i++) {
                if (!room.occupiedBeds.includes(i)) {
                    units.push({ value: `${room.name} - Bed ${i}`, rent: room.bedRent });
                }
            }
        });
        unitSelect.innerHTML = '<option value="">Select Bed</option>' + 
            units.map(u => `<option value="${u.value}">${u.value} (₹${u.rent})</option>`).join('');
    } else if (property.type === 'apartment') {
        unitSelect.innerHTML = `<option value="${property.unitNumber}">${property.unitNumber}</option>`;
        document.getElementById('tenantRent').value = property.monthlyRent + (property.maintenance || 0);
    } else {
        unitSelect.innerHTML = '<option value="Full Property">Full Property</option>';
        document.getElementById('tenantRent').value = property.monthlyRent;
    }
}


// Update Property Form
function updatePropertyForm() {
    const type = document.getElementById('propertyType').value;
    document.querySelectorAll('.property-type-fields').forEach(el => el.style.display = 'none');
    
    if (type === 'house') document.getElementById('houseFields').style.display = 'block';
    if (type === 'apartment') document.getElementById('apartmentFields').style.display = 'block';
    if (type === 'pg') document.getElementById('pgFields').style.display = 'block';
}

function addPGRoom() {
    const container = document.getElementById('pgRoomsContainer');
    const roomEntry = document.createElement('div');
    roomEntry.className = 'pg-room-entry';
    roomEntry.innerHTML = `
        <input type="text" placeholder="Room Name" class="pg-room-name">
        <input type="number" placeholder="Beds" class="pg-room-beds" min="1">
        <input type="number" placeholder="Rent per Bed (₹)" class="pg-bed-rent" min="0">
        <button type="button" class="btn-remove" onclick="removePGRoom(this)">×</button>
    `;
    container.appendChild(roomEntry);
}

function removePGRoom(btn) {
    const rooms = document.querySelectorAll('.pg-room-entry');
    if (rooms.length > 1) {
        btn.parentElement.remove();
    }
}

// Form Submissions
document.getElementById('propertyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const type = document.getElementById('propertyType').value;
    const property = {
        id: Date.now(),
        name: document.getElementById('propertyName').value,
        type: type,
        address: document.getElementById('propertyAddress').value,
        amenities: document.getElementById('propertyAmenities').value.split(',').map(a => a.trim()),
        status: 'vacant'
    };
    
    if (type === 'house') {
        property.totalRooms = parseInt(document.getElementById('houseRooms').value) || 1;
        property.monthlyRent = parseInt(document.getElementById('houseRent').value);
    } else if (type === 'apartment') {
        property.floor = parseInt(document.getElementById('apartmentFloor').value);
        property.unitNumber = document.getElementById('apartmentUnit').value;
        property.monthlyRent = parseInt(document.getElementById('apartmentRent').value);
        property.maintenance = parseInt(document.getElementById('apartmentMaintenance').value) || 0;
    } else if (type === 'pg') {
        property.gender = document.getElementById('pgGender').value;
        property.mealsIncluded = document.getElementById('pgMeals').value;
        property.rooms = [];
        
        document.querySelectorAll('.pg-room-entry').forEach(entry => {
            const name = entry.querySelector('.pg-room-name').value;
            const beds = parseInt(entry.querySelector('.pg-room-beds').value);
            const rent = parseInt(entry.querySelector('.pg-bed-rent').value);
            if (name && beds) {
                property.rooms.push({ name, beds, bedRent: rent, occupiedBeds: [] });
            }
        });
    }
    
    properties.push(property);
    addActivity('property', `New property "${property.name}" added`);
    
    closeModal('addPropertyModal');
    renderProperties();
    updateDashboard();
});

document.getElementById('tenantForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const tenant = {
        id: Date.now(),
        name: document.getElementById('tenantName').value,
        phone: document.getElementById('tenantPhone').value,
        email: document.getElementById('tenantEmail').value,
        idProof: document.getElementById('tenantIdProof').value,
        propertyId: parseInt(document.getElementById('tenantProperty').value),
        unit: document.getElementById('tenantUnit').value,
        monthlyRent: parseInt(document.getElementById('tenantRent').value),
        deposit: parseInt(document.getElementById('tenantDeposit').value) || 0,
        leaseStart: document.getElementById('tenantLeaseStart').value,
        leaseEnd: document.getElementById('tenantLeaseEnd').value,
        emergencyContact: document.getElementById('tenantEmergencyContact').value,
        status: 'active'
    };
    
    tenants.push(tenant);
    
    // Mark bed/unit as occupied
    const property = properties.find(p => p.id === tenant.propertyId);
    if (property && property.type === 'pg') {
        const [roomName, bedStr] = tenant.unit.split(' - ');
        const room = property.rooms.find(r => r.name === roomName);
        if (room) {
            const bedNum = parseInt(bedStr.replace('Bed ', ''));
            room.occupiedBeds.push(bedNum);
        }
    }
    
    // Create rent payment entry
    rentPayments.push({
        id: Date.now() + 1,
        tenantId: tenant.id,
        amount: tenant.monthlyRent,
        month: new Date().toISOString().slice(0, 7),
        dueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString().split('T')[0],
        status: 'pending'
    });
    
    addActivity('tenant', `New tenant "${tenant.name}" added`);
    
    closeModal('addTenantModal');
    renderTenants();
    updateDashboard();
});

document.getElementById('rentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const payment = {
        id: Date.now(),
        tenantId: parseInt(document.getElementById('rentTenant').value),
        amount: parseInt(document.getElementById('rentAmount').value),
        date: document.getElementById('rentDate').value,
        month: document.getElementById('rentMonth').value,
        mode: document.getElementById('rentMode').value,
        notes: document.getElementById('rentNotes').value,
        status: 'paid'
    };
    
    rentPayments.push(payment);
    
    const tenant = tenants.find(t => t.id === payment.tenantId);
    addActivity('payment', `${tenant.name} paid ₹${payment.amount.toLocaleString('en-IN')}`);
    
    closeModal('collectRentModal');
    renderRentPayments();
    updateDashboard();
});

// Helper Functions
function addActivity(type, text) {
    activities.unshift({ type, text, time: 'Just now' });
    if (activities.length > 10) activities.pop();
}

function editProperty(id) {
    alert('Edit functionality coming soon!');
}

function deleteProperty(id) {
    if (confirm('Are you sure you want to delete this property?')) {
        properties = properties.filter(p => p.id !== id);
        renderProperties();
        updateDashboard();
    }
}

function editTenant(id) {
    alert('Edit functionality coming soon!');
}

function deleteTenant(id) {
    if (confirm('Are you sure you want to delete this tenant?')) {
        tenants = tenants.filter(t => t.id !== id);
        renderTenants();
        updateDashboard();
    }
}

// Show Property Details
function showPropertyDetails(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const content = document.getElementById('propertyDetailsContent');
    const stats = getPropertyStats(property);
    
    let bedGridHtml = '';
    if (property.type === 'pg') {
        bedGridHtml = property.rooms.map(room => {
            let beds = '';
            for (let i = 1; i <= room.beds; i++) {
                const isOccupied = room.occupiedBeds.includes(i);
                const tenant = tenants.find(t => t.unit === `${room.name} - Bed ${i}`);
                beds += `
                    <div class="bed-card ${isOccupied ? 'occupied' : 'vacant'}">
                        <div class="bed-label">${room.name} - Bed ${i}</div>
                        <div class="bed-status">${isOccupied ? 'Occupied' : 'Vacant'}</div>
                        ${tenant ? `<div class="bed-tenant">${tenant.name}</div>` : ''}
                    </div>
                `;
            }
            return `<h4 style="margin: 1rem 0 0.5rem;">${room.name}</h4><div class="bed-grid">${beds}</div>`;
        }).join('');
    }
    
    content.innerHTML = `
        <div class="property-details-header">
            <span class="property-details-type">${getPropertyTypeLabel(property.type)}</span>
            <h2 class="property-details-name">${property.name}</h2>
            <p class="property-details-address">${property.address}</p>
        </div>
        
        <div class="details-section">
            <h3>Property Details</h3>
            <div class="details-grid">
                ${property.type === 'house' ? `
                    <div class="detail-item">
                        <div class="detail-label">Total Rooms</div>
                        <div class="detail-value">${property.totalRooms}</div>
                    </div>
                ` : ''}
                ${property.type === 'apartment' ? `
                    <div class="detail-item">
                        <div class="detail-label">Floor</div>
                        <div class="detail-value">${property.floor}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Unit Number</div>
                        <div class="detail-value">${property.unitNumber}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Maintenance</div>
                        <div class="detail-value">₹${property.maintenance}</div>
                    </div>
                ` : ''}
                ${property.type === 'pg' ? `
                    <div class="detail-item">
                        <div class="detail-label">Gender</div>
                        <div class="detail-value">${property.gender}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Meals</div>
                        <div class="detail-value">${property.mealsIncluded === 'yes' ? 'Included' : 'Not Included'}</div>
                    </div>
                ` : ''}
                <div class="detail-item">
                    <div class="detail-label">Monthly Rent</div>
                    <div class="detail-value">₹${property.type === 'pg' ? stats.rent : property.monthlyRent}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Occupancy</div>
                    <div class="detail-value">${stats.occupied}/${stats.units}</div>
                </div>
            </div>
        </div>
        
        ${property.type === 'pg' ? `
            <div class="details-section">
                <h3>Bed Status</h3>
                ${bedGridHtml}
            </div>
        ` : ''}
        
        <div class="details-section">
            <h3>Amenities</h3>
            <div class="details-grid">
                ${property.amenities.map(a => `<div class="detail-item"><div class="detail-value">${a}</div></div>`).join('')}
            </div>
        </div>
    `;
    
    document.getElementById('propertyDetailsModal').classList.add('active');
}

// Reports (placeholder)
function renderReports() {
    // Reports would render charts here using Chart.js or similar
    const performance = document.getElementById('propertyPerformance');
    performance.innerHTML = properties.map(p => {
        const stats = getPropertyStats(p);
        const occupancyPercent = Math.round((stats.occupied / stats.units) * 100);
        return `
            <div style="margin-bottom: 1rem; padding: 1rem; background: #f8fafc; border-radius: 6px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <strong>${p.name}</strong>
                    <span>${occupancyPercent}% occupied</span>
                </div>
                <div style="background: #e2e8f0; border-radius: 4px; height: 8px; overflow: hidden;">
                    <div style="background: #10b981; height: 100%; width: ${occupancyPercent}%;"></div>
                </div>
            </div>
        `;
    }).join('');
}
