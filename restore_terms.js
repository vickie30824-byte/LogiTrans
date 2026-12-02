const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'terminology.json');

// 交通领域专业术语词典
const dict = {
  '交通': 'Transportation', '运输': 'Transport', '交通运输': 'Transportation',
  '综合交通运输体系': 'Comprehensive Transportation System', '道路': 'Road',
  '公路': 'Highway', '高速公路': 'Expressway', '铁路': 'Railway',
  '高速铁路': 'High-speed Railway', '地铁': 'Subway', '城市轨道交通': 'Urban Rail Transit',
  '桥梁': 'Bridge', '隧道': 'Tunnel', '枢纽': 'Hub', '交通枢纽': 'Transportation Hub',
  '物流枢纽': 'Logistics Hub', '港口': 'Port', '机场': 'Airport', '航空': 'Aviation',
  '航运': 'Shipping', '车辆': 'Vehicle', '汽车': 'Automobile',
  '新能源汽车': 'New Energy Vehicle', '公交车': 'Bus', '货车': 'Truck',
  '客车': 'Passenger Vehicle', '船舶': 'Ship', '动车': 'EMU', '高铁': 'High-speed Rail',
  '交通标线': 'Road Marking', '交通事故': 'Traffic Accident', '拥堵': 'Congestion',
  '限速': 'Speed Limit', '停车': 'Parking', '驾驶': 'Driving', '行车': 'Driving',
  '智能交通': 'Intelligent Transportation', '智能交通系统': 'Intelligent Transportation System',
  '自动驾驶': 'Autonomous Driving', '车联网': 'Vehicle Networking', '智能网联': 'Intelligent Connected',
  '智能网联新能源汽车': 'Intelligent Connected New Energy Vehicle', '导航': 'Navigation',
  '定位': 'Positioning', '智能电网': 'Smart Grid', '物流': 'Logistics',
  '货运': 'Freight Transport', '客运': 'Passenger Transport', '多式联运': 'Multimodal Transport',
  '冷链': 'Cold Chain', '冷链物流': 'Cold Chain Logistics', '仓储': 'Warehousing',
  '配送': 'Distribution', '快递': 'Express Delivery', '供应链': 'Supply Chain',
  '流通体系': 'Circulation System', '基础设施': 'Infrastructure',
  '交通基础设施': 'Transportation Infrastructure', '数字基础设施': 'Digital Infrastructure',
  '路网': 'Road Network', '干线': 'Arterial Road', '支线': 'Branch Line',
  '环线': 'Loop Line', '管网': 'Pipeline Network', '地下管网': 'Underground Pipeline Network',
  '综合管廊': 'Utility Tunnel', '公共交通': 'Public Transportation',
  '绿色出行': 'Green Travel', '低碳': 'Low Carbon', '绿色': 'Green',
  '新能源': 'New Energy', '氢能': 'Hydrogen Energy', '充电': 'Charging',
  '排放': 'Emission', '碳排放': 'Carbon Emission', '零碳': 'Zero Carbon',
  '零碳园区': 'Zero Carbon Industrial Park', '零碳工厂': 'Zero Carbon Factory',
  '交通规划': 'Transportation Planning', '城市地下管网': 'Urban Underground Pipeline Network',
  '长江经济带': 'Yangtze River Economic Belt', '西部陆海新通道': 'New Western Land-Sea Corridor',
  '一带一路': 'Belt and Road Initiative', '收费': 'Toll',
  '电子收费': 'Electronic Toll Collection', 'ETC': 'ETC', '转移支付': 'Transfer Payment',
  '特别国债': 'Special Government Bond', '超长期特别国债': 'Ultra-long Special Treasury Bond',
  '高标准农田': 'High-standard Farmland', '消费品以旧换新': 'Consumer Goods Trade-in',
  '汽车报废更新': 'Vehicle Scrapping and Renewal', '汽车置换更新': 'Vehicle Replacement and Renewal',
  '家电以旧换新': 'Home Appliance Trade-in', '智能产品': 'Intelligent Product',
  '智能制造': 'Intelligent Manufacturing', '绿色制造': 'Green Manufacturing',
  '服务型制造': 'Service-oriented Manufacturing', '商业航天': 'Commercial Aerospace',
  '低空经济': 'Low-altitude Economy', '创新药': 'Innovative Drug', '新材料': 'New Material',
  '生物医药': 'Biomedicine', '机器人': 'Robot', '量子科技': 'Quantum Technology',
  '人工智能': 'Artificial Intelligence', '数字化': 'Digitalization', '网络化': 'Networking',
  '智能化': 'Intelligentization', '产业升级': 'Industrial Upgrading',
  '产业链': 'Industrial Chain', '先进制造业集群': 'Advanced Manufacturing Cluster',
  '新型工业化': 'New Industrialization', '技术改造': 'Technical Transformation',
  '能源强国': 'Energy Power', '新型能源体系': 'New Energy System',
  '分布式能源': 'Distributed Energy', '抽水蓄能': 'Pumped Storage',
  '新型储能': 'New Energy Storage', '清洁能源': 'Clean Energy',
  '沙戈荒': 'Desert, Gobi, and Wasteland', '氢能综合应用': 'Comprehensive Hydrogen Energy Application',
  '零碳公路运输': 'Zero Carbon Highway Transport', '煤炭跨区域运输': 'Cross-regional Coal Transport',
  '电煤运输': 'Power Coal Transport', '技术合同': 'Technology Contract',
  '集成电路': 'Integrated Circuit', '芯片': 'Chip', '数字丝绸之路': 'Digital Silk Road',
  '数字基础设施互联互通': 'Digital Infrastructure Interconnection', '现代化': 'Modernization',
  '发展道路': 'Development Path', '和平发展道路': 'Path of Peaceful Development'
};

function getDomain(term) {
  if (term.includes('智能') || term.includes('网联') || term.includes('自动驾驶')) return '智能交通';
  if (term.includes('物流') || term.includes('冷链') || term.includes('供应链') || term.includes('仓储')) return '物流管理';
  if (term.includes('新能源') || term.includes('碳') || term.includes('绿色') || term.includes('氢能') || term.includes('储能')) return '绿色交通';
  if (term.includes('铁路') || term.includes('高铁') || term.includes('轨道')) return '轨道交通';
  if (term.includes('航空') || term.includes('机场') || term.includes('航天') || term.includes('低空')) return '航空运输';
  if (term.includes('港') || term.includes('航运') || term.includes('船舶')) return '水路运输';
  if (term.includes('安全') || term.includes('事故')) return '交通安全';
  if (term.includes('经济') || term.includes('产业') || term.includes('制造')) return '交通经济';
  return '交通工程';
}

const abbr = {
  '智能交通系统': 'ITS', '电子收费': 'ETC', 'ETC': 'ETC', '新能源汽车': 'NEV',
  '高速铁路': 'HSR', '城市轨道交通': 'URT', '多式联运': 'MT', '人工智能': 'AI',
  '一带一路': 'BRI', '集成电路': 'IC', '动车': 'EMU'
};

let id = 1785121266400;
const terms = Object.entries(dict).map(([chinese, english]) => ({
  id: id++, chinese, english, source: '交通术语词典', publishDate: '2025-03-05',
  definition: '交通领域专业术语', domain: getDomain(chinese),
  abbreviation: abbr[chinese] || '', createdAt: new Date().toISOString(),
  error: false, errorType: null
}));

fs.writeFileSync(file, JSON.stringify(terms, null, 2), 'utf8');
console.log('恢复完成，共', terms.length, '个术语');
