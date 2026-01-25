// js/config-loader.js
if (typeof window.RegionConfigManager === 'undefined') {
    window.RegionConfigManager = class {
    constructor() {
        this.currentRegion = 'beijing'; // 使用北京作为默认地区
        this.regionConfigs = {};
    }

    init(regionConfigs) {
        this.regionConfigs = regionConfigs || window.regionConfigs; // 初始化地区配置数据
        
        // 使用配置中的第一个地区ID作为初始地区
        const firstRegionId = Object.keys(this.regionConfigs)[0];
        this.currentRegion = firstRegionId || this.currentRegion;
        this.switchRegion(this.currentRegion);
    }

    switchRegion(regionId) {
        if (!this.regionConfigs[regionId]) {
            console.error('地区配置不存在:', regionId);
            return;
        }

        this.currentRegion = regionId;
        const config = this.regionConfigs[regionId];
        this.updateUI(config);
    }

    updateUI(config) {
        const merchantDisplay = document.getElementById('merchantFullNameDisplay');
        const acquirerDisplay = document.getElementById('acquirerDisplay');
        const clearingDisplay = document.getElementById('clearingServiceDisplay');
        const productNameInput = document.getElementById('productName');
        const paymentMethodInput = document.getElementById('paymentMethod');

        if (merchantDisplay) merchantDisplay.textContent = config.merchantFullName;
        if (acquirerDisplay) acquirerDisplay.textContent = config.acquirer;
        if (clearingDisplay) clearingDisplay.textContent = config.clearingService;
        if (productNameInput) productNameInput.value = config.productName;
        if (paymentMethodInput) paymentMethodInput.value = config.paymentMethod;
    }

    getCurrentConfig() {
        return this.regionConfigs[this.currentRegion];
    }
};
window.regionManager = new RegionConfigManager();
window.regionManager.init();