//メインサーバーファイルは既に作成済みのbackend_apiを使用
//プロ野球特化ユーティリティ作成
// チーム名正規化ユーティリティ
const TEAM_MAPPINGS = {
    // セントラル・リーグ
    '巨人': 'giants',
    'ジャイアンツ': 'giants',
    '読売': 'giants',
    'G': 'giants',
    
    '阪神': 'tigers', 
    'タイガース': 'tigers',
    'T': 'tigers',
    
    '広島': 'carp',
    'カープ': 'carp',
    '東洋': 'carp',
    'C': 'carp',
    
    'DeNA': 'baystars',
    '横浜': 'baystars',
    'ベイスターズ': 'baystars',
    'DB': 'baystars',
    
    '中日': 'dragons',
    'ドラゴンズ': 'dragons', 
    'D': 'dragons',
    
    'ヤクルト': 'swallows',
    'スワローズ': 'swallows',
    '東京ヤクルト': 'swallows',
    'S': 'swallows',
    
    // パシフィック・リーグ
    'ソフトバンク': 'hawks',
    'ホークス': 'hawks',
    '福岡': 'hawks',
    'H': 'hawks',
    
    'ロッテ': 'marines',
    'マリーンズ': 'marines',
    '千葉': 'marines',
    'M': 'marines',
    
    '西武': 'lions',
    'ライオンズ': 'lions',
    '埼玉': 'lions',
    'L': 'lions',
    
    '日本ハム': 'fighters',
    'ファイターズ': 'fighters',
    '北海道': 'fighters',
    'F': 'fighters',
    
    '楽天': 'eagles',
    'イーグルス': 'eagles',
    '東北': 'eagles',
    'E': 'eagles',
    
    'オリックス': 'buffaloes',
    'バファローズ': 'buffaloes',
    'Bs': 'buffaloes'
};

function normalizeTeamName(teamName) {
    if (!teamName) return null;
    
    const normalized = TEAM_MAPPINGS[teamName.trim()];
    if (normalized) return normalized;
    
    // 完全一致しない場合、部分一致を試行
    for (const [key, value] of Object.entries(TEAM_MAPPINGS)) {
        if (teamName.includes(key) || key.includes(teamName)) {
            return value;
        }
    }
    
    return teamName.toLowerCase();
}

function getTeamDisplayName(teamId) {
    const DISPLAY_NAMES = {
        'giants': '読売ジャイアンツ',
        'tigers': '阪神タイガース', 
        'carp': '広島東洋カープ',
        'baystars': '横浜DeNAベイスターズ',
        'dragons': '中日ドラゴンズ',
        'swallows': '東京ヤクルトスワローズ',
        'hawks': '福岡ソフトバンクホークス',
        'marines': '千葉ロッテマリーンズ',
        'lions': '埼玉西武ライオンズ',
        'fighters': '北海道日本ハムファイターズ',
        'eagles': '東北楽天ゴールデンイーグルス',
        'buffaloes': 'オリックス・バファローズ'
    };
    
    return DISPLAY_NAMES[teamId] || teamId;
}

function getLeague(teamId) {
    const CENTRAL_TEAMS = ['giants', 'tigers', 'carp', 'baystars', 'dragons', 'swallows'];
    const PACIFIC_TEAMS = ['hawks', 'marines', 'lions', 'fighters', 'eagles', 'buffaloes'];
    
    if (CENTRAL_TEAMS.includes(teamId)) return 'central';
    if (PACIFIC_TEAMS.includes(teamId)) return 'pacific';
    return null;
}

module.exports = {
    normalizeTeamName,
    getTeamDisplayName,
    getLeague,
    TEAM_MAPPINGS
};