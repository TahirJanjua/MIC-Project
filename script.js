// ============================================
// SYSTEM ARCHITECTURE PORTFOLIO - SCRIPT
// Interactive system map with filtering & modals
// ============================================

// System Data Model
const systemsData = [
    {
        id: 'covid-ai',
        name: 'AI4COVID-19 Diagnostic System',
        domain: 'healthcare',
        constraints: ['high-risk', 'regulatory'],
        roles: ['ai', 'systems'],
        scale: '50K+ scans, 15 hospitals',
        status: 'Research',
        risk: 'High',
        position: { x: 200, y: 150 },
        color: '#10b981',
        image: 'assets/ai-healthcare.png',
        goal: 'Automated COVID-19 detection from chest X-rays with clinical-grade accuracy and interpretability.',
        metrics: [
            { label: 'Accuracy', value: '94.3%' },
            { label: 'Sensitivity', value: '96.1%' },
            { label: 'Processing Time', value: '<3s' },
            { label: 'Deployments', value: '15 sites' }
        ],
        architecture: [
            {
                title: 'Data Ingestion',
                desc: 'DICOM image processing pipeline',
                why: 'Medical imaging requires DICOM compliance and metadata preservation'
            },
            {
                title: 'Preprocessing',
                desc: 'Normalization, augmentation, quality validation',
                why: 'Ensures consistent input quality across varied hospital equipment'
            },
            {
                title: 'Deep Learning Model',
                desc: 'CNN-based classification with attention mechanisms',
                why: 'Attention layers provide interpretability for clinical trust'
            },
            {
                title: 'Validation & Explainability',
                desc: 'GradCAM heatmaps, confidence scoring',
                why: 'Clinicians require visual explanations to trust AI decisions'
            },
            {
                title: 'Deployment',
                desc: 'Containerized API with HIPAA compliance',
                why: 'Healthcare data requires strict security and audit trails'
            },
            {
                title: 'Monitoring',
                desc: 'Performance tracking, drift detection',
                why: 'Medical AI must be continuously validated against real-world data'
            }
        ],
        connections: []
    },
    {
        id: 'otp-api',
        name: 'OTP Business Rule API',
        domain: 'govt',
        constraints: ['low-latency', 'regulatory'],
        roles: ['backend', 'systems'],
        scale: '500K+ requests/day',
        status: 'Production',
        risk: 'Medium',
        position: { x: 450, y: 250 },
        color: '#3b82f6',
        image: 'assets/cloud-architecture.png',
        goal: 'Real-time one-time-password generation and validation API for government identity systems.',
        metrics: [
            { label: 'Uptime', value: '99.94%' },
            { label: 'Avg Latency', value: '42ms' },
            { label: 'Peak QPS', value: '8,500' },
            { label: 'Error Rate', value: '0.02%' }
        ],
        architecture: [
            {
                title: 'API Gateway',
                desc: 'Rate limiting, authentication, routing',
                why: 'Government systems require strict access controls and audit logs'
            },
            {
                title: 'Business Rules Engine',
                desc: 'Configurable OTP generation logic',
                why: 'Different departments have varying security requirements'
            },
            {
                title: 'Distributed Cache',
                desc: 'Redis cluster for OTP storage',
                why: 'Sub-50ms latency requires in-memory storage'
            },
            {
                title: 'Database Layer',
                desc: 'PostgreSQL with replication',
                why: 'Persistent audit trail for compliance'
            },
            {
                title: 'Monitoring',
                desc: 'Prometheus + Grafana alerting',
                why: 'Government SLAs demand proactive issue detection'
            }
        ],
        connections: []
    },
    {
        id: 'fraud-detection',
        name: 'Government Fraud Detection Platform',
        domain: 'govt',
        constraints: ['high-risk', 'regulatory'],
        roles: ['ai', 'data', 'backend'],
        scale: '1.2M+ transactions/month',
        status: 'Production',
        risk: 'High',
        position: { x: 600, y: 150 },
        color: '#ef4444',
        image: 'assets/data-dashboard.png',
        goal: 'Machine learning-powered fraud detection for government benefit programs with real-time risk scoring.',
        metrics: [
            { label: 'Fraud Detected', value: '$4.2M' },
            { label: 'Precision', value: '89.7%' },
            { label: 'False Positive Rate', value: '2.1%' },
            { label: 'Processing Time', value: '<500ms' }
        ],
        architecture: [
            {
                title: 'Data Ingestion',
                desc: 'Multi-source transaction streaming',
                why: 'Fraud detection requires real-time data from multiple agencies'
            },
            {
                title: 'Feature Engineering',
                desc: 'Behavioral pattern extraction',
                why: 'Fraud patterns are complex and require domain-specific features'
            },
            {
                title: 'ML Inference',
                desc: 'Ensemble models for risk scoring',
                why: 'Ensemble approach balances accuracy and explainability'
            },
            {
                title: 'Risk Threshold Engine',
                desc: 'Adaptive threshold tuning',
                why: 'Balances fraud detection with operational capacity'
            },
            {
                title: 'Alert System',
                desc: 'Prioritized case management queue',
                why: 'Investigators need actionable, prioritized alerts'
            },
            {
                title: 'Feedback Loop',
                desc: 'Investigator feedback for model retraining',
                why: 'Human expertise improves model accuracy over time'
            }
        ],
        connections: []
    },
    {
        id: 'financial-reporting',
        name: 'Financial Transaction Reporting Engine',
        domain: 'finance',
        constraints: ['low-latency', 'regulatory'],
        roles: ['backend', 'data'],
        scale: '5M+ transactions/day',
        status: 'Production',
        risk: 'High',
        position: { x: 350, y: 400 },
        color: '#f59e0b',
        image: 'assets/data-dashboard.png',
        goal: 'High-throughput financial transaction aggregation and regulatory reporting system for Priceline Group.',
        metrics: [
            { label: 'Throughput', value: '5.2M/day' },
            { label: 'Processing Latency', value: '<2s' },
            { label: 'Data Accuracy', value: '99.99%' },
            { label: 'Report Generation', value: '<15min' }
        ],
        architecture: [
            {
                title: 'Data Ingestion',
                desc: 'Kafka-based event streaming',
                why: 'High-volume transactions require distributed streaming'
            },
            {
                title: 'Transformation Layer',
                desc: 'Apache Spark for aggregation',
                why: 'Complex transformations at scale need distributed computing'
            },
            {
                title: 'Data Warehouse',
                desc: 'Columnar storage for analytics',
                why: 'Regulatory queries require fast analytical queries'
            },
            {
                title: 'Reporting Engine',
                desc: 'Automated compliance report generation',
                why: 'Manual reporting is error-prone and time-consuming'
            },
            {
                title: 'Audit Trail',
                desc: 'Immutable transaction logs',
                why: 'Financial regulations require complete audit history'
            }
        ],
        connections: []
    },
    {
        id: 'galaxy-classification',
        name: 'Galaxy Classification Pipeline',
        domain: 'research',
        constraints: [],
        roles: ['ai', 'data'],
        scale: '100K+ galaxy images',
        status: 'Research',
        risk: 'Low',
        position: { x: 150, y: 350 },
        color: '#8b5cf6',
        image: 'assets/ai-healthcare.png',
        goal: 'Automated morphological classification of galaxies using deep learning for astronomical research.',
        metrics: [
            { label: 'Classification Accuracy', value: '92.8%' },
            { label: 'Images Processed', value: '100K+' },
            { label: 'Model Training Time', value: '6 hours' },
            { label: 'Inference Speed', value: '50ms/image' }
        ],
        architecture: [
            {
                title: 'Data Collection',
                desc: 'Astronomical survey data ingestion',
                why: 'Research requires standardized data from telescope surveys'
            },
            {
                title: 'Preprocessing',
                desc: 'Image normalization, noise reduction',
                why: 'Astronomical images have unique noise characteristics'
            },
            {
                title: 'CNN Architecture',
                desc: 'ResNet-based classifier',
                why: 'Deep architectures capture subtle morphological features'
            },
            {
                title: 'Training Pipeline',
                desc: 'Transfer learning with domain adaptation',
                why: 'Limited labeled data requires transfer learning approach'
            },
            {
                title: 'Validation',
                desc: 'Expert astronomer verification',
                why: 'Research applications require scientific validation'
            }
        ],
        connections: []
    }
];

// Define edges/connections between systems
const edgesData = [
    {
        from: 'covid-ai',
        to: 'fraud-detection',
        type: 'Shared ML Deployment Pattern',
        description: 'Both systems leverage containerized ML deployment with continuous monitoring. Lessons from COVID-19 model drift detection directly informed fraud model monitoring strategy.',
        color: '#10b981'
    },
    {
        from: 'otp-api',
        to: 'fraud-detection',
        type: 'Shared Compliance Requirements',
        description: 'Both systems operate under strict government regulatory compliance. Audit logging and data retention strategies are shared across both platforms.',
        color: '#3b82f6'
    },
    {
        from: 'fraud-detection',
        to: 'financial-reporting',
        type: 'Shared Scalability Constraints',
        description: 'Both handle high-volume transaction processing. Kafka streaming architecture from financial reporting influenced fraud detection data ingestion design.',
        color: '#f59e0b'
    },
    {
        from: 'covid-ai',
        to: 'galaxy-classification',
        type: 'Shared Preprocessing Strategies',
        description: 'Image preprocessing techniques (normalization, augmentation) developed for medical imaging were adapted for astronomical image processing.',
        color: '#8b5cf6'
    },
    {
        from: 'financial-reporting',
        to: 'otp-api',
        type: 'Shared Failure Modes',
        description: 'Both systems experienced lazy loading issues. Performance optimization strategies developed for financial engine were applied to OTP API caching layer.',
        color: '#3b82f6'
    }
];

// Add connections to systems
edgesData.forEach(edge => {
    const fromSystem = systemsData.find(s => s.id === edge.from);
    const toSystem = systemsData.find(s => s.id === edge.to);

    if (fromSystem) {
        fromSystem.connections.push({
            targetId: edge.to,
            targetName: toSystem?.name || '',
            type: edge.type,
            description: edge.description
        });
    }

    if (toSystem) {
        toSystem.connections.push({
            targetId: edge.from,
            targetName: fromSystem?.name || '',
            type: edge.type,
            description: edge.description
        });
    }
});

// Global State
let activeFilters = {
    domain: 'all',
    constraint: 'all',
    role: 'all'
};

// DOM Elements
const systemMap = document.getElementById('systemMap');
const nodesGroup = document.getElementById('nodes');
const edgesGroup = document.getElementById('edges');
const systemModal = document.getElementById('systemModal');
const edgeModal = document.getElementById('edgeModal');
const closeModalBtn = document.getElementById('closeModal');
const closeEdgeModalBtn = document.getElementById('closeEdgeModal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderEdges();
    renderNodes();
    setupFilters();
    setupModalHandlers();
});

// Render System Nodes
function renderNodes() {
    nodesGroup.innerHTML = '';

    systemsData.forEach(system => {
        const nodeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        nodeGroup.classList.add('system-node');
        nodeGroup.setAttribute('data-id', system.id);
        nodeGroup.setAttribute('data-domain', system.domain);
        system.constraints.forEach(c => nodeGroup.setAttribute(`data-constraint-${c}`, 'true'));
        system.roles.forEach(r => nodeGroup.setAttribute(`data-role-${r}`, 'true'));

        // Node circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.classList.add('node-circle');
        circle.setAttribute('cx', system.position.x);
        circle.setAttribute('cy', system.position.y);
        circle.setAttribute('r', '40');
        circle.setAttribute('fill', system.color);
        circle.setAttribute('opacity', '0.2');
        circle.setAttribute('stroke', system.color);
        circle.setAttribute('stroke-width', '2');
        circle.setAttribute('filter', 'url(#glow)');

        // Node text
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.classList.add('node-text');
        text.setAttribute('x', system.position.x);
        text.setAttribute('y', system.position.y - 55);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('fill', '#e5e7eb');
        text.textContent = system.name.length > 30 ? system.name.substring(0, 27) + '...' : system.name;

        // Status badge
        const status = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        status.classList.add('node-status');
        status.setAttribute('x', system.position.x);
        status.setAttribute('y', system.position.y + 4);
        status.setAttribute('text-anchor', 'middle');
        status.setAttribute('fill', system.color);
        status.setAttribute('font-weight', 'bold');
        status.textContent = system.status;

        nodeGroup.appendChild(circle);
        nodeGroup.appendChild(text);
        nodeGroup.appendChild(status);

        // Click handler
        nodeGroup.addEventListener('click', () => openSystemModal(system));

        nodesGroup.appendChild(nodeGroup);
    });
}

// Render Edges
function renderEdges() {
    edgesGroup.innerHTML = '';

    edgesData.forEach(edge => {
        const fromSystem = systemsData.find(s => s.id === edge.from);
        const toSystem = systemsData.find(s => s.id === edge.to);

        if (!fromSystem || !toSystem) return;

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.classList.add('edge-line');
        line.setAttribute('x1', fromSystem.position.x);
        line.setAttribute('y1', fromSystem.position.y);
        line.setAttribute('x2', toSystem.position.x);
        line.setAttribute('y2', toSystem.position.y);
        line.setAttribute('data-from', edge.from);
        line.setAttribute('data-to', edge.to);
        line.setAttribute('stroke', edge.color);

        // Click handler for edge
        line.addEventListener('click', (e) => {
            e.stopPropagation();
            openEdgeModal(edge);
        });

        edgesGroup.appendChild(line);
    });
}

// Filter Systems
function applyFilters() {
    const nodes = document.querySelectorAll('.system-node');
    const edges = document.querySelectorAll('.edge-line');

    nodes.forEach(node => {
        const domain = node.getAttribute('data-domain');
        const nodeId = node.getAttribute('data-id');

        let matchesDomain = activeFilters.domain === 'all' || domain === activeFilters.domain;

        let matchesConstraint = activeFilters.constraint === 'all' ||
            node.getAttribute(`data-constraint-${activeFilters.constraint}`) === 'true';

        let matchesRole = activeFilters.role === 'all' ||
            node.getAttribute(`data-role-${activeFilters.role}`) === 'true';

        const matches = matchesDomain && matchesConstraint && matchesRole;

        if (matches) {
            node.classList.remove('faded');
        } else {
            node.classList.add('faded');
        }
    });

    // Fade edges if either endpoint is faded
    edges.forEach(edge => {
        const fromNode = document.querySelector(`.system-node[data-id="${edge.getAttribute('data-from')}"]`);
        const toNode = document.querySelector(`.system-node[data-id="${edge.getAttribute('data-to')}"]`);

        if (fromNode?.classList.contains('faded') || toNode?.classList.contains('faded')) {
            edge.classList.add('faded');
        } else {
            edge.classList.remove('faded');
        }
    });
}

// Setup Filter Buttons
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterType = btn.getAttribute('data-type');
            const filterValue = btn.getAttribute('data-filter');

            // Update active state
            document.querySelectorAll(`.filter-btn[data-type="${filterType}"]`).forEach(b => {
                b.classList.remove('active');
            });
            btn.classList.add('active');

            // Update filter state
            activeFilters[filterType] = filterValue;

            // Apply filters
            applyFilters();
        });
    });
}

// Open System Detail Modal
function openSystemModal(system) {
    document.getElementById('modalTitle').textContent = system.name;

    // Badges
    const badgesHtml = `
        <span class="badge badge-domain">${system.domain.charAt(0).toUpperCase() + system.domain.slice(1)}</span>
        <span class="badge badge-status">${system.status}</span>
        <span class="badge ${system.risk === 'High' ? 'badge-high-risk' : 'badge-risk'}">Risk: ${system.risk}</span>
    `;
    document.getElementById('modalBadges').innerHTML = badgesHtml;

    // Goal with Image
    const goalHtml = `
        <p class="text-gray-600 mb-4">${system.goal}</p>
        ${system.image ? `<img src="${system.image}" alt="${system.name}" class="system-image" />` : ''}
    `;
    document.getElementById('modalGoal').innerHTML = goalHtml;

    // Architecture
    const archHtml = system.architecture.map(layer => `
        <div class="arch-layer">
            <div class="arch-layer-title">${layer.title}</div>
            <div class="arch-layer-desc">${layer.desc}</div>
            <div class="arch-layer-why">Why: ${layer.why}</div>
        </div>
    `).join('');
    document.getElementById('modalArchitecture').innerHTML = archHtml;

    // Metrics
    const metricsHtml = system.metrics.map(metric => `
        <div class="metric-card">
            <div class="metric-value">${metric.value}</div>
            <div class="metric-label">${metric.label}</div>
        </div>
    `).join('');
    document.getElementById('modalMetrics').innerHTML = metricsHtml;

    // Connections
    const connectionsHtml = system.connections.length > 0
        ? system.connections.map(conn => `
            <div class="connection-item">
                <div class="connection-title">${conn.targetName}</div>
                <div class="connection-type">${conn.type}</div>
            </div>
        `).join('')
        : '<p class="text-gray-400 text-sm">No direct connections</p>';
    document.getElementById('modalConnections').innerHTML = connectionsHtml;

    systemModal.classList.add('active');
}

// Open Edge Modal
function openEdgeModal(edge) {
    const fromSystem = systemsData.find(s => s.id === edge.from);
    const toSystem = systemsData.find(s => s.id === edge.to);

    document.getElementById('edgeModalTitle').textContent = edge.type;
    document.getElementById('edgeModalContent').innerHTML = `
        <p class="text-sm mb-4"><strong>From:</strong> ${fromSystem?.name || 'Unknown'}</p>
        <p class="text-sm mb-4"><strong>To:</strong> ${toSystem?.name || 'Unknown'}</p>
        <p class="text-sm">${edge.description}</p>
    `;

    edgeModal.classList.add('active');
}

// Setup Modal Handlers
function setupModalHandlers() {
    closeModalBtn.addEventListener('click', () => {
        systemModal.classList.remove('active');
    });

    closeEdgeModalBtn.addEventListener('click', () => {
        edgeModal.classList.remove('active');
    });

    // Close on background click
    systemModal.addEventListener('click', (e) => {
        if (e.target === systemModal) {
            systemModal.classList.remove('active');
        }
    });

    edgeModal.addEventListener('click', (e) => {
        if (e.target === edgeModal) {
            edgeModal.classList.remove('active');
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            systemModal.classList.remove('active');
            edgeModal.classList.remove('active');
        }
    });
}
