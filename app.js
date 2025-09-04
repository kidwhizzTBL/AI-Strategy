// AI Strategy Platform JavaScript
class AIStrategyPlatform {
    constructor() {
        this.data = this.initializeData();
        this.progress = new Map();
        this.currentView = 'dashboard';
        
        this.init();
    }

    initializeData() {
        return {
            "aiImplementationAreas": [
                {
                    "id": "strategy",
                    "name": "AI Strategy",
                    "description": "Define the AI vision, analyze external trends, communicate strategy, identify priorities, and establish processes to refine AI strategy",
                    "color": "#1e3a8a",
                    "icon": "♔",
                    "initialActivities": [
                        {
                            "id": "define_vision",
                            "title": "Define the AI Vision",
                            "description": "Establish a clear, compelling vision for AI that aligns with business objectives and organizational values",
                            "details": "Work with executive leadership to create a comprehensive AI vision statement that defines how AI will transform the organization, create value, and support strategic goals. Include specific outcomes, timelines, and success criteria.",
                            "deliverables": ["AI Vision Statement", "Strategic Alignment Document", "Success Metrics Framework"],
                            "timeline": "2-4 weeks",
                            "stakeholders": ["CEO", "CTO", "Strategy Team", "Board of Directors"]
                        },
                        {
                            "id": "measure_maturity",
                            "title": "Measure AI Maturity",
                            "description": "Conduct comprehensive assessment of current AI capabilities, infrastructure, and organizational readiness",
                            "details": "Evaluate existing AI initiatives, technology stack, data readiness, skill levels, and organizational culture to establish baseline maturity across multiple dimensions",
                            "deliverables": ["Maturity Assessment Report", "Gap Analysis", "Readiness Scorecard"],
                            "timeline": "3-6 weeks",
                            "stakeholders": ["IT Leadership", "Data Teams", "Business Units", "HR"]
                        },
                        {
                            "id": "prioritize_use_cases",
                            "title": "Prioritize Initial AI Use Cases",
                            "description": "Identify and prioritize high-impact, low-complexity AI use cases for initial implementation",
                            "details": "Evaluate potential AI applications across business functions using criteria such as business value, technical feasibility, data availability, and strategic alignment",
                            "deliverables": ["Use Case Inventory", "Prioritization Matrix", "Implementation Roadmap"],
                            "timeline": "4-6 weeks",
                            "stakeholders": ["Business Leaders", "Technical Teams", "Subject Matter Experts"]
                        }
                    ],
                    "advancedActivities": [
                        {
                            "id": "refine_strategy",
                            "title": "Establish Process to Refine AI Strategy",
                            "description": "Create systematic approach for continuous strategy evolution and optimization",
                            "details": "Implement governance processes, feedback mechanisms, and performance monitoring to ensure AI strategy remains aligned with changing business needs and market conditions",
                            "deliverables": ["Strategy Review Process", "Governance Framework", "Performance Monitoring System"],
                            "timeline": "Ongoing",
                            "stakeholders": ["Strategy Committee", "AI Center of Excellence", "Executive Leadership"]
                        }
                    ]
                },
                {
                    "id": "value",
                    "name": "AI Value",
                    "description": "Define value for initial use cases, track value, prioritize AI portfolio, establish target operating model, and set up value monitoring",
                    "color": "#0891b2",
                    "icon": "💰",
                    "initialActivities": [
                        {
                            "id": "define_value_framework",
                            "title": "Define Value for Initial AI Use Cases",
                            "description": "Establish comprehensive value measurement framework for AI initiatives",
                            "details": "Create detailed business cases with quantifiable value metrics including cost savings, revenue generation, efficiency gains, and strategic benefits",
                            "deliverables": ["Value Framework", "Business Case Templates", "ROI Calculators"],
                            "timeline": "2-4 weeks",
                            "stakeholders": ["Finance", "Business Analysts", "Project Managers"]
                        },
                        {
                            "id": "track_value",
                            "title": "Track Value of Initial Use Cases",
                            "description": "Implement systematic value tracking and measurement processes",
                            "details": "Deploy monitoring systems to track actual vs. projected value, establish reporting mechanisms, and create feedback loops for continuous improvement",
                            "deliverables": ["Value Tracking Dashboard", "Performance Reports", "Variance Analysis"],
                            "timeline": "Ongoing",
                            "stakeholders": ["Analytics Team", "Finance", "Business Units"]
                        }
                    ],
                    "advancedActivities": [
                        {
                            "id": "value_monitoring",
                            "title": "Set up AI Value Monitoring System",
                            "description": "Establish enterprise-wide value monitoring and optimization capabilities",
                            "details": "Create comprehensive monitoring infrastructure to track value realization across entire AI portfolio, including automated reporting and predictive analytics",
                            "deliverables": ["Monitoring Platform", "Automated Reports", "Optimization Recommendations"],
                            "timeline": "8-12 weeks",
                            "stakeholders": ["Analytics Center of Excellence", "Finance", "IT Operations"]
                        }
                    ]
                },
                {
                    "id": "organization",
                    "name": "AI Organization",
                    "description": "Create AI resourcing plan, set up community of practice, form external partnerships, and manage AI partnerships",
                    "color": "#059669",
                    "icon": "🏢",
                    "initialActivities": [
                        {
                            "id": "resource_plan",
                            "title": "Create an AI Resourcing Plan",
                            "description": "Develop comprehensive plan for AI talent acquisition and resource allocation",
                            "details": "Define required roles, skills, and competencies for AI initiatives. Create recruitment strategy, budget allocation, and organizational structure",
                            "deliverables": ["Resource Plan", "Role Definitions", "Recruitment Strategy"],
                            "timeline": "4-6 weeks",
                            "stakeholders": ["HR", "Hiring Managers", "Budget Owners"]
                        },
                        {
                            "id": "community_practice",
                            "title": "Set up an AI Community of Practice",
                            "description": "Establish collaborative network for knowledge sharing and best practice development",
                            "details": "Create forums, regular meetings, and knowledge sharing platforms to foster AI expertise development across the organization",
                            "deliverables": ["Community Framework", "Knowledge Sharing Platform", "Meeting Schedules"],
                            "timeline": "2-4 weeks",
                            "stakeholders": ["AI Practitioners", "Subject Matter Experts", "Knowledge Management"]
                        }
                    ],
                    "advancedActivities": [
                        {
                            "id": "partnership_management",
                            "title": "Set up Process to Manage AI Partnerships",
                            "description": "Establish systematic approach for managing external AI partnerships and vendor relationships",
                            "details": "Create partnership governance framework, vendor evaluation criteria, and relationship management processes for AI suppliers and technology partners",
                            "deliverables": ["Partnership Framework", "Vendor Evaluation Criteria", "Relationship Management Process"],
                            "timeline": "6-8 weeks",
                            "stakeholders": ["Procurement", "Legal", "AI Leadership"]
                        }
                    ]
                },
                {
                    "id": "people_culture",
                    "name": "AI People and Culture",
                    "description": "Create workforce plan, set up change management, create awareness campaigns, launch literacy programs, and drive AI literacy",
                    "color": "#dc2626",
                    "icon": "👥",
                    "initialActivities": [
                        {
                            "id": "workforce_plan",
                            "title": "Create an Initial AI Workforce Plan",
                            "description": "Develop strategy for workforce transformation to support AI implementation",
                            "details": "Assess current workforce capabilities, identify skill gaps, and create development plans for AI-enabled roles and responsibilities",
                            "deliverables": ["Workforce Assessment", "Skills Gap Analysis", "Development Plan"],
                            "timeline": "4-8 weeks",
                            "stakeholders": ["HR", "Learning & Development", "Business Leaders"]
                        },
                        {
                            "id": "change_management",
                            "title": "Create an AI Change Management Plan",
                            "description": "Establish comprehensive change management strategy for AI transformation",
                            "details": "Address organizational resistance, communication strategies, training needs, and support systems to ensure successful AI adoption",
                            "deliverables": ["Change Management Plan", "Communication Strategy", "Training Framework"],
                            "timeline": "6-8 weeks",
                            "stakeholders": ["Change Management Team", "Communications", "Leadership"]
                        }
                    ],
                    "advancedActivities": [
                        {
                            "id": "ai_literacy",
                            "title": "Use AI Literacy Programs for AI Governance Tools",
                            "description": "Deploy comprehensive AI literacy and governance training across the organization",
                            "details": "Implement organization-wide AI education programs covering ethics, governance, practical applications, and responsible AI use",
                            "deliverables": ["Literacy Curriculum", "Training Materials", "Assessment Framework"],
                            "timeline": "12-16 weeks",
                            "stakeholders": ["Learning & Development", "AI Governance Team", "All Employees"]
                        }
                    ]
                },
                {
                    "id": "governance",
                    "name": "AI Governance",
                    "description": "Identify risks and mitigation, establish ethical principles, gain buy-in for governance, define decision rights, and pilot governance tooling",
                    "color": "#7c3aed",
                    "icon": "⚖️",
                    "initialActivities": [
                        {
                            "id": "risk_identification",
                            "title": "Identify Top AI Risks and Mitigation",
                            "description": "Conduct comprehensive risk assessment and develop mitigation strategies",
                            "details": "Identify potential AI risks including ethical, operational, regulatory, and technical risks. Develop comprehensive mitigation strategies and monitoring processes",
                            "deliverables": ["Risk Assessment Report", "Mitigation Strategies", "Risk Register"],
                            "timeline": "4-6 weeks",
                            "stakeholders": ["Risk Management", "Legal", "Compliance", "AI Teams"]
                        },
                        {
                            "id": "ethical_principles",
                            "title": "Establish AI Ethical Principles",
                            "description": "Define organizational ethical framework for AI development and deployment",
                            "details": "Create comprehensive ethical guidelines covering fairness, transparency, accountability, privacy, and human oversight in AI systems",
                            "deliverables": ["Ethics Framework", "Principle Guidelines", "Review Process"],
                            "timeline": "3-6 weeks",
                            "stakeholders": ["Ethics Committee", "Legal", "Leadership", "Stakeholder Groups"]
                        }
                    ],
                    "advancedActivities": [
                        {
                            "id": "governance_tooling",
                            "title": "Pilot AI Governance Tooling",
                            "description": "Implement and test AI governance tools and automated monitoring systems",
                            "details": "Deploy technical solutions for AI model monitoring, bias detection, explainability, and compliance tracking across AI implementations",
                            "deliverables": ["Governance Tools", "Monitoring Dashboard", "Compliance Reports"],
                            "timeline": "8-12 weeks",
                            "stakeholders": ["AI Engineering", "Compliance", "Risk Management"]
                        }
                    ]
                },
                {
                    "id": "engineering",
                    "name": "AI Engineering",
                    "description": "Establish build vs. buy framework, select vendors, develop design patterns, create vendor strategy, and stand up AI platform engineering",
                    "color": "#db2777",
                    "icon": "⚙️",
                    "initialActivities": [
                        {
                            "id": "build_buy_framework",
                            "title": "Establish Build vs. Buy Framework",
                            "description": "Create systematic approach for AI solution sourcing decisions",
                            "details": "Develop decision framework considering factors like core competency, cost, timeline, customization needs, and strategic importance",
                            "deliverables": ["Decision Framework", "Evaluation Criteria", "Assessment Tools"],
                            "timeline": "3-4 weeks",
                            "stakeholders": ["Architecture Team", "Procurement", "Engineering Leadership"]
                        },
                        {
                            "id": "vendor_selection",
                            "title": "Select Vendors for Initial AI Use Cases",
                            "description": "Evaluate and select appropriate vendors and technology partners",
                            "details": "Conduct vendor assessments, proof of concepts, and negotiations for initial AI implementations",
                            "deliverables": ["Vendor Assessment", "Selected Partners", "Contracts"],
                            "timeline": "6-10 weeks",
                            "stakeholders": ["Procurement", "Technical Evaluation Team", "Legal"]
                        }
                    ],
                    "advancedActivities": [
                        {
                            "id": "platform_engineering",
                            "title": "Stand Up AI Platform Engineering",
                            "description": "Establish comprehensive AI engineering platform and capabilities",
                            "details": "Build enterprise AI platform including MLOps, model management, deployment automation, monitoring, and governance capabilities",
                            "deliverables": ["AI Platform", "Engineering Framework", "Operating Procedures"],
                            "timeline": "16-24 weeks",
                            "stakeholders": ["Platform Engineering", "AI Engineering", "Infrastructure Team"]
                        }
                    ]
                },
                {
                    "id": "data",
                    "name": "AI Data",
                    "description": "Assess data readiness, implement data readiness plan, build analytics, extend governance, and implement data observability",
                    "color": "#6b7280",
                    "icon": "📊",
                    "initialActivities": [
                        {
                            "id": "data_readiness",
                            "title": "Assess Data Readiness for Initial AI Use Cases",
                            "description": "Evaluate data quality, availability, and suitability for AI applications",
                            "details": "Conduct comprehensive data assessment including quality, completeness, accessibility, and compliance for planned AI use cases",
                            "deliverables": ["Data Assessment Report", "Quality Metrics", "Readiness Plan"],
                            "timeline": "4-6 weeks",
                            "stakeholders": ["Data Engineers", "Data Scientists", "Business Analysts"]
                        },
                        {
                            "id": "readiness_plan",
                            "title": "Implement Data Readiness Plan",
                            "description": "Execute plan to prepare data for AI implementation",
                            "details": "Clean, transform, and prepare data according to AI requirements including establishing data pipelines and quality controls",
                            "deliverables": ["Clean Datasets", "Data Pipelines", "Quality Controls"],
                            "timeline": "8-12 weeks",
                            "stakeholders": ["Data Engineering", "Data Quality Team", "IT Operations"]
                        }
                    ],
                    "advancedActivities": [
                        {
                            "id": "data_observability",
                            "title": "Implement Data Observability for AI",
                            "description": "Establish comprehensive data monitoring and observability capabilities",
                            "details": "Deploy data monitoring tools, establish alerting systems, and create data health dashboards to ensure continuous data quality for AI systems",
                            "deliverables": ["Observability Platform", "Monitoring Dashboards", "Alert Systems"],
                            "timeline": "10-14 weeks",
                            "stakeholders": ["Data Engineering", "Platform Engineering", "Operations Team"]
                        }
                    ]
                }
            ]
        };
    }

    init() {
        this.renderProgressGrid();
        this.renderImplementationAreas();
        this.setupEventListeners();
        this.updateOverallProgress();
    }

    setupEventListeners() {
        // Navigation toggle
        document.getElementById('nav-toggle')?.addEventListener('click', () => {
            const menu = document.getElementById('nav-menu');
            menu?.classList.toggle('hidden');
        });

        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                this.navigateTo(target);
                document.getElementById('nav-menu')?.classList.add('hidden');
            });
        });

        // Reset progress
        document.getElementById('reset-progress')?.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all progress? This action cannot be undone.')) {
                this.resetProgress();
            }
        });

        // Export summary
        document.getElementById('export-summary')?.addEventListener('click', () => {
            this.exportSummary();
        });

        // Modal close handlers
        document.getElementById('modal-close')?.addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('modal-close-btn')?.addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('activity-modal')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal__overlay')) {
                this.closeModal();
            }
        });

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    renderProgressGrid() {
        const progressGrid = document.getElementById('progress-grid');
        if (!progressGrid) return;

        progressGrid.innerHTML = '';

        this.data.aiImplementationAreas.forEach(area => {
            const totalActivities = area.initialActivities.length + area.advancedActivities.length;
            const completedActivities = this.getCompletedActivities(area.id);
            const progress = totalActivities > 0 ? (completedActivities / totalActivities) * 100 : 0;

            const progressCard = document.createElement('div');
            progressCard.className = 'progress-card';
            progressCard.addEventListener('click', () => this.navigateTo(area.id));

            progressCard.innerHTML = `
                <div class="progress-card__header">
                    <div class="progress-card__icon" style="background-color: ${area.color}">
                        ${area.icon}
                    </div>
                    <h4 class="progress-card__title">${area.name}</h4>
                </div>
                <div class="progress-bar">
                    <div class="progress-bar__fill" style="width: ${progress}%"></div>
                </div>
                <div class="progress-card__stats">
                    <span>${completedActivities}/${totalActivities} activities</span>
                    <span>${Math.round(progress)}%</span>
                </div>
            `;

            progressGrid.appendChild(progressCard);
        });
    }

    renderImplementationAreas() {
        const container = document.getElementById('implementation-areas');
        if (!container) return;

        container.innerHTML = '';

        this.data.aiImplementationAreas.forEach(area => {
            const areaSection = document.createElement('div');
            areaSection.className = 'area-section';
            areaSection.id = area.id;

            areaSection.innerHTML = `
                <div class="area-header" data-area="${area.id}">
                    <div class="area-header__icon" style="background-color: ${area.color}">
                        ${area.icon}
                    </div>
                    <div class="area-header__content">
                        <h3>${area.name}</h3>
                        <p>${area.description}</p>
                    </div>
                    <div class="area-header__toggle" id="toggle-${area.id}">▼</div>
                </div>
                <div class="area-content hidden" id="content-${area.id}">
                    <div class="activity-tabs">
                        <button class="activity-tab active" data-area="${area.id}" data-type="initial">
                            Initial Activities (${area.initialActivities.length})
                        </button>
                        <button class="activity-tab" data-area="${area.id}" data-type="advanced">
                            Advanced Activities (${area.advancedActivities.length})
                        </button>
                    </div>
                    <div class="activities-list" id="activities-${area.id}-initial">
                        ${this.renderActivities(area.initialActivities, area.id)}
                    </div>
                    <div class="activities-list hidden" id="activities-${area.id}-advanced">
                        ${this.renderActivities(area.advancedActivities, area.id)}
                    </div>
                </div>
            `;

            container.appendChild(areaSection);

            // Add event listeners for this area
            this.setupAreaEventListeners(area.id);
        });
    }

    setupAreaEventListeners(areaId) {
        // Area header toggle
        const header = document.querySelector(`[data-area="${areaId}"]`);
        if (header) {
            header.addEventListener('click', () => this.toggleArea(areaId));
        }

        // Activity tabs
        const tabs = document.querySelectorAll(`[data-area="${areaId}"].activity-tab`);
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.stopPropagation();
                const type = tab.getAttribute('data-type');
                this.switchTab(areaId, type);
            });
        });

        // Activity checkboxes
        const area = this.data.aiImplementationAreas.find(a => a.id === areaId);
        if (area) {
            [...area.initialActivities, ...area.advancedActivities].forEach(activity => {
                const checkbox = document.getElementById(activity.id);
                if (checkbox) {
                    checkbox.addEventListener('change', () => this.toggleActivity(activity.id));
                }
            });
        }

        // View details buttons
        const detailButtons = document.querySelectorAll(`#${areaId} .activity-actions button`);
        detailButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const activityId = button.getAttribute('data-activity');
                if (activityId) {
                    this.showActivityDetails(activityId, areaId);
                }
            });
        });
    }

    renderActivities(activities, areaId) {
        return activities.map(activity => `
            <div class="activity-item">
                <div class="activity-header">
                    <div class="activity-checkbox">
                        <input type="checkbox" id="${activity.id}" 
                               ${this.isActivityCompleted(activity.id) ? 'checked' : ''}>
                    </div>
                    <div class="activity-info">
                        <h4 class="activity-title">${activity.title}</h4>
                        <p class="activity-description">${activity.description}</p>
                        <div class="activity-meta">
                            <span>⏱️ ${activity.timeline}</span>
                            <span>👥 ${activity.stakeholders.length} stakeholders</span>
                            <span>📋 ${activity.deliverables.length} deliverables</span>
                        </div>
                    </div>
                    <div class="activity-actions">
                        <button class="btn btn--outline btn--xs" data-activity="${activity.id}">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    toggleArea(areaId) {
        const content = document.getElementById(`content-${areaId}`);
        const toggle = document.getElementById(`toggle-${areaId}`);
        
        if (!content || !toggle) return;

        content.classList.toggle('hidden');
        toggle.classList.toggle('rotated');
    }

    switchTab(areaId, type) {
        // Update tab states
        const tabs = document.querySelectorAll(`[data-area="${areaId}"].activity-tab`);
        tabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-type') === type) {
                tab.classList.add('active');
            }
        });

        // Show/hide activity lists
        const initialList = document.getElementById(`activities-${areaId}-initial`);
        const advancedList = document.getElementById(`activities-${areaId}-advanced`);

        if (type === 'initial') {
            initialList?.classList.remove('hidden');
            advancedList?.classList.add('hidden');
        } else {
            initialList?.classList.add('hidden');
            advancedList?.classList.remove('hidden');
        }
    }

    toggleActivity(activityId) {
        const checkbox = document.getElementById(activityId);
        if (!checkbox) return;

        if (checkbox.checked) {
            this.progress.set(activityId, true);
        } else {
            this.progress.delete(activityId);
        }

        this.updateOverallProgress();
        this.renderProgressGrid();
    }

    showActivityDetails(activityId, areaId) {
        const area = this.data.aiImplementationAreas.find(a => a.id === areaId);
        if (!area) return;

        const activity = [...area.initialActivities, ...area.advancedActivities]
            .find(a => a.id === activityId);
        if (!activity) return;

        const modal = document.getElementById('activity-modal');
        const title = document.getElementById('modal-title');
        const body = document.getElementById('modal-body');

        if (!modal || !title || !body) return;

        title.textContent = activity.title;
        
        body.innerHTML = `
            <div class="modal-section">
                <h4>Overview</h4>
                <p>${activity.description}</p>
            </div>
            
            <div class="modal-section">
                <h4>Detailed Implementation Guide</h4>
                <p>${activity.details}</p>
            </div>
            
            <div class="modal-section">
                <h4>Key Deliverables</h4>
                <ul>
                    ${activity.deliverables.map(d => `<li>${d}</li>`).join('')}
                </ul>
            </div>
            
            <div class="modal-section">
                <h4>Stakeholder Involvement</h4>
                <ul>
                    ${activity.stakeholders.map(s => `<li>${s}</li>`).join('')}
                </ul>
            </div>
            
            <div class="modal-meta">
                <div class="modal-meta-item">
                    <div class="modal-meta-label">Timeline</div>
                    <div class="modal-meta-value">${activity.timeline}</div>
                </div>
                <div class="modal-meta-item">
                    <div class="modal-meta-label">Status</div>
                    <div class="modal-meta-value">
                        ${this.isActivityCompleted(activityId) ? 
                            '<span class="status status--success">Completed</span>' : 
                            '<span class="status status--info">Not Started</span>'}
                    </div>
                </div>
            </div>
            
            <div class="modal-section">
                <h4>Implementation Tips</h4>
                <ul>
                    <li>Ensure clear communication with all stakeholders from the beginning</li>
                    <li>Establish regular check-in meetings to track progress</li>
                    <li>Document all decisions and learnings for future reference</li>
                    <li>Consider piloting approaches before full-scale implementation</li>
                </ul>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    closeModal() {
        const modal = document.getElementById('activity-modal');
        modal?.classList.add('hidden');
    }

    navigateTo(target) {
        if (target === 'dashboard') {
            document.querySelector('.dashboard')?.scrollIntoView({ behavior: 'smooth' });
        } else {
            const element = document.getElementById(target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                // Auto-expand the area if it's collapsed
                const content = document.getElementById(`content-${target}`);
                if (content?.classList.contains('hidden')) {
                    this.toggleArea(target);
                }
            }
        }
    }

    getCompletedActivities(areaId) {
        const area = this.data.aiImplementationAreas.find(a => a.id === areaId);
        if (!area) return 0;

        const allActivities = [...area.initialActivities, ...area.advancedActivities];
        return allActivities.filter(activity => this.progress.has(activity.id)).length;
    }

    getTotalActivities() {
        return this.data.aiImplementationAreas.reduce((total, area) => {
            return total + area.initialActivities.length + area.advancedActivities.length;
        }, 0);
    }

    getTotalCompletedActivities() {
        return this.progress.size;
    }

    isActivityCompleted(activityId) {
        return this.progress.has(activityId);
    }

    updateOverallProgress() {
        const total = this.getTotalActivities();
        const completed = this.getTotalCompletedActivities();
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        const completionRate = document.getElementById('completion-rate');
        const activitiesCompleted = document.getElementById('activities-completed');

        if (completionRate) completionRate.textContent = `${percentage}%`;
        if (activitiesCompleted) activitiesCompleted.textContent = `${completed}`;
    }

    resetProgress() {
        this.progress.clear();
        
        // Uncheck all checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });
        
        this.updateOverallProgress();
        this.renderProgressGrid();
    }

    exportSummary() {
        const total = this.getTotalActivities();
        const completed = this.getTotalCompletedActivities();
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        // Generate summary report
        let summary = `AI STRATEGY IMPLEMENTATION SUMMARY\n`;
        summary += `Generated: ${new Date().toLocaleDateString()}\n\n`;
        summary += `OVERALL PROGRESS\n`;
        summary += `================\n`;
        summary += `Completion Rate: ${percentage}%\n`;
        summary += `Activities Completed: ${completed}/${total}\n\n`;

        summary += `PROGRESS BY AREA\n`;
        summary += `================\n`;

        this.data.aiImplementationAreas.forEach(area => {
            const areaTotal = area.initialActivities.length + area.advancedActivities.length;
            const areaCompleted = this.getCompletedActivities(area.id);
            const areaPercentage = areaTotal > 0 ? Math.round((areaCompleted / areaTotal) * 100) : 0;
            
            summary += `${area.name}: ${areaPercentage}% (${areaCompleted}/${areaTotal})\n`;
        });

        summary += `\nCOMPLETED ACTIVITIES\n`;
        summary += `====================\n`;

        this.data.aiImplementationAreas.forEach(area => {
            const completedInArea = [...area.initialActivities, ...area.advancedActivities]
                .filter(activity => this.progress.has(activity.id));
            
            if (completedInArea.length > 0) {
                summary += `\n${area.name}:\n`;
                completedInArea.forEach(activity => {
                    summary += `  ✓ ${activity.title}\n`;
                });
            }
        });

        summary += `\nRECOMMENDATIONS\n`;
        summary += `===============\n`;
        summary += `• Focus on foundational activities before advancing to complex implementations\n`;
        summary += `• Ensure stakeholder alignment throughout the process\n`;
        summary += `• Establish regular progress reviews and checkpoints\n`;
        summary += `• Consider industry benchmarks: 12-24 months for full implementation\n`;
        summary += `• Maintain executive sponsorship and clear communication\n`;

        // Create downloadable content
        const blob = new Blob([summary], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `AI_Strategy_Summary_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }
}

// Initialize the platform when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.platform = new AIStrategyPlatform();
});

// Smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});