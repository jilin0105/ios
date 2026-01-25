// config/regions.js - 全国各省市高速支付配置 (最终清理版)
const regionConfigs = {
	// =================================================================
    // ============== 以下为各省市唯一、标准的配置信息 ===============
    // =================================================================

	// 华北地区
	'1': { // 特殊ID，作为北京的唯一标识
        id: '1',
        merchantName: '北京速通科技有限公司',
        merchantFullName: '北京速通科技有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'bj.png',
	    barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '120000': { // 天津
        id: '120000',
        merchantName: '天津高速移动支付',
        merchantFullName: '天津高速路网运营管理有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'tj.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 20 },
        showProductCode: false
    },
    '130000': { // 河北
        id: '130000',
        merchantName: '河北交投智能',
        merchantFullName: '河北交投智能科技股份有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'hbzt.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '140000': { // 山西
        id: '140000',
        merchantName: '山西高速ETC运营服务中心',
        merchantFullName: '山西省交通信息通信有限公司不停车收费运营服务中心',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '兴业银行股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'sxx.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '150000': { // 内蒙古
        id: '150000',
        merchantName: '内蒙古自治区交通运输综合行政执法总队',
        merchantFullName: '内蒙古自治区交通运输综合行政执法总队',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '通联支付网络服务股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'hb.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    
    // 东北地区
    '210000': { // 辽宁
        id: '210000',
        merchantName: '辽宁高速',
        merchantFullName: '辽宁省高速公路运营管理有限责任公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'lllnnn.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 20 },
        showProductCode: false
    },
    '220000': { // 吉林
        id: '220000',
        merchantName: '吉林省奇展投资管理有限公司',
        merchantFullName: '吉林省奇展投资管理有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '中国建设银行股份有限公司深圳市分行',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'js.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '230000': { // 黑龙江
        id: '230000',
        merchantName: '黑龙江省收费公路联网运营结算中心',
        merchantFullName: '黑龙江省交通运输信息和科学研究中心(黑龙江省收费公路联网运营结算中心)',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '中国建设银行股份有限公司深圳市分行',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'bcb.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 17, acquirer: 18, clearing: 20 },
        showProductCode: false
    },
    
    // 华东地区
    '310000': { // 上海
        id: '310000',
        merchantName: '上海耐特高速公路收费结算有限公司',
        merchantFullName: '上海耐特高速公路收费结算有限公司',
        productName: 'test',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '上海浦东发展银行股份有限公司深圳分行',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'pf.png',
		barcodePrefix: "190", // From image
        barcodeTimeFormat: 'MMDDHHMMSS', // From image
        barcodeSuffixLength: 15, // From image
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '320000': { // 江苏
        id: '320000',
        merchantName: '通行宝',
        merchantFullName: '江苏通行宝智慧交通科技股份有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '银联商务支付股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'jst.png',
		barcodePrefix: "20", // Original, assuming it's correct
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '330000': { // 浙江
        id: '330000',
        merchantName: '浙江省交通投资集团有限公司',
        merchantFullName: '浙江高速公路有限责任公司。',
        productName: '浙江高速:  高速通行费 ',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '中国邮政储蓄银行股份有限公司浙江省分行',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'zgyzcx.jpg',
		barcodePrefix: "31146125", // From image
        barcodeTimeFormat: 'MMDDHHMMSS', // From image
        barcodeSuffixLength: 0, // From image
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '340000': { // 安徽
        id: '340000',
        merchantName: '安徽省高速公路联网运营有限公司',
        merchantFullName: '安徽省高速公路联网运营有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '银联商务支付股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'ah.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 17 },
        showProductCode: false
    },
    '350000': { // 福建
        id: '350000',
        merchantName: '福建省高速公路集团有限公司电子收费管理中心',
        merchantFullName: '福建省高速公路集团有限公司',
        productName: '福建高速公路-通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'fj.jpg',
		barcodePrefix: "350612", // From image
        barcodeTimeFormat: 'YYMMDDHHMMSS', // From image
        barcodeSuffixLength: 4, // From image
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 20 },
        showProductCode: false
    },
    '360000': { // 江西
        id: '360000',
        merchantName: '江西高速',
        merchantFullName: '江西省交通监控指挥中心',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '招商银行股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'jiangxi.jpg',
		barcodePrefix: "002225", // From image
        barcodeTimeFormat: 'MMDDHHMMSS', // From image
        barcodeSuffixLength: 8, // From image
        breakPositions: { product: 25, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '370000': { // 山东
        id: '370000',
        merchantName: '山东高速',
        merchantFullName: '山东高速信联支付有限公司电子收费中心',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'sdd.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 17 },
        showProductCode: false
    },
    
    // 中南地区
    '410000': { // 河南
        id: '410000',
        merchantName: '河南高速',
        merchantFullName: '河南省高速公路联网监控收费通信服务有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'tvv.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '420000': { // 湖北
        id: '420000',
        merchantName: '湖北省高速公路联网收费中心',
        merchantFullName: '湖北省高速公路联网收费中心',
        productName: '湖北省高速公路联网收费中心',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '银联商务股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'ah.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 30, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '430000': { // 湖南
        id: '430000',
        merchantName: '湖南高速',
        merchantFullName: '湖南省高速公路联网收费管理有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '招商银行股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'hunan.jpg',
		barcodePrefix: "002225", // From image
        barcodeTimeFormat: 'MMDDHHMMSS', // From image
        barcodeSuffixLength: 8, // From image
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 18 },
        showProductCode: false
    },
    '440000': { // 广东
        id: '440000',
        merchantName: '广东联合电子服务股份有限公司',
        merchantFullName: '广东联合电子服务股份有限公司',
        productName: '通行费_',
        productCodePrefix: 'ES010031',
        productCodeAlgorithm: 'datetime_random',
        paymentMethod: '零钱',
        acquirer: '招商银行股份有限公司广东自贸试验区南沙分行',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'gdlh.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 3, merchant: 30, acquirer: 18, clearing: 20 },
        showProductCode: true
    },
    '450000': { // 广西
        id: '450000',
        merchantName: '广西捷通高速科技有限公司',
        merchantFullName: '广西捷通高速科技有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '招商银行股份有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'zsty.png',
		barcodePrefix: "002225", // From image
        barcodeTimeFormat: 'MMDDHHMMSS', // From image
        barcodeSuffixLength: 8, // From image
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 20 },
        showProductCode: false
    },
    '460000': { // 海南
        id: '460000',
        merchantName: '海南省交通规费征稽局',
        merchantFullName: '海南省交通规费征稽局',
        productName: '海南省交通规费征稽局-消费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '中国建设银行股份有限公司深圳市分行',
        clearingService: '由网联清算有限公司提供付款清算服务',
        avatar: 'hnnn.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 20 },
        showProductCode: false
    },
    
    // 西南地区
    '500000': { // 重庆
        id: '500000',
        merchantName: '重庆通渝',
        merchantFullName: '重庆通渝科技有限公司',
        productName: '重庆高速通行费- XX站_XX站  ',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'cq0.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '510000': { // 四川
        id: '510000',
        merchantName: '四川智能交通系统管理有限公司',
        merchantFullName: '四川智能交通系统管理有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '中国工商银行股份有限公司牡丹卡中心',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'sichuan.jpg',
		barcodePrefix: "44024784000", // Original, assuming it's correct
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '520004': { // 贵州
        id: '520004',
        merchantName: '贵州高速',
        merchantFullName: '贵州黔通智联科技股份有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'qiantx.jpg',
		barcodePrefix: "002225", // Changed from "PRO20" to a generic numeric prefix
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '530000': { // 云南
        id: '530000',
        merchantName: '云南公路联网',
        merchantFullName: '云南公路联网收费管理有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'ynsss.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 30, acquirer: 18, clearing: 20 },
        showProductCode: false
    },
    '540000': { // 西藏
        id: '540000',
        merchantName: '西藏交通',
        merchantFullName: '西藏自治区交通厅高速公路管理局',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'tvccc.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    
    // 西北地区
    '610000': { // 陕西
        id: '610000',
        merchantName: '陕西交通控股集团有限公司',
        merchantFullName: '陕西交通控股集团有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '招商银行股份有限公司',
        clearingService: '由中国银联股份有限公司提供收款清算服务',
        avatar: 'zsty.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 25, merchant: 14, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '620000': { // 甘肃
        id: '620000',
        merchantName: '甘肃高速',
        merchantFullName: '甘肃省高速公路联网收费清分结算中心',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'tvv.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '630000': { // 青海
        id: '630000',
        merchantName: '青海高速',
        merchantFullName: '青海省高速公路运营管理有限公司',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'tvccc.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '640000': { // 宁夏
        id: '640000',
        merchantName: '宁夏交投',
        merchantFullName: '宁夏交投高速公路管理有限公司',
        productName: '宁夏交投高速公路管理有限公司-消费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '中国建设银行股份有限公司深圳市分行',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'js.png',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    '650000': { // 新疆
        id: '650000',
        merchantName: '新疆交通',
        merchantFullName: '新疆维吾尔自治区交通建设管理局',
        productName: '高速通行费',
        productCodeAlgorithm: 'empty',
        paymentMethod: '零钱',
        acquirer: '财付通支付科技有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'tvccc.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 17, merchant: 17, acquirer: 17, clearing: 17 },
        showProductCode: false
    },
    
    // 特殊配置
    '2': { // 深圳
        id: '2',
        merchantName: '深圳高速公路集团股份有限公司',
        merchantFullName: '深圳高速公路集团股份有限公司',
        productName: '高速收费(订单号:',
        productCodePrefix: '00081205',
        productCodeAlgorithm: 'date_random',
        paymentMethod: '零钱',
        acquirer: '招商银行股份有限公司',
        clearingService: '由网联清算有限公司提供收款清算服务',
        avatar: 'sz.jpg',
		barcodePrefix: "002225", // Adjusted based on common pattern
        barcodeTimeFormat: 'MMDDHHMMSS',
        barcodeSuffixLength: 8,
        breakPositions: { product: 7, merchant: 30, acquirer: 17, clearing: 20 },
        showProductCode: true
    }
}; 
window.regionConfigs = regionConfigs;