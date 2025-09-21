//日付処理ユーティリティ
const moment = require('moment');
require('moment/locale/ja');

moment.locale('ja');

// プロ野球シーズン判定
function isRegularSeason(date = new Date()) {
    const momentDate = moment(date);
    const year = momentDate.year();
    const month = momentDate.month() + 1;
    
    // 3月末～10月中旬をレギュラーシーズンとする
    const seasonStart = moment(`${year}-03-20`);
    const seasonEnd = moment(`${year}-10-15`);
    
    return momentDate.isBetween(seasonStart, seasonEnd, 'day', '[]');
}

function isPlayoffSeason(date = new Date()) {
    const momentDate = moment(date);
    const year = momentDate.year();
    const month = momentDate.month() + 1;
    
    // 10月中旬～11月をプレーオフシーズンとする
    return month === 10 || month === 11;
}

function isOffSeason(date = new Date()) {
    return !isRegularSeason(date) && !isPlayoffSeason(date);
}

function getCurrentSeason(date = new Date()) {
    const momentDate = moment(date);
    let year = momentDate.year();
    
    // 1-2月は前年度シーズン扱い
    if (momentDate.month() + 1 <= 2) {
        year -= 1;
    }
    
    return year;
}

function formatGameDate(date) {
    return moment(date).format('M月D日(ddd)');
}

function formatGameTime(date) {
    return moment(date).format('HH:mm');
}

function getSeasonPhase(date = new Date()) {
    if (isRegularSeason(date)) return 'regular';
    if (isPlayoffSeason(date)) return 'playoff';
    return 'off';
}

// ゲーム開催日判定（一般的に火曜日以外）
function isGameDay(date = new Date()) {
    const dayOfWeek = moment(date).day();
    // 0: 日曜, 1: 月曜, 2: 火曜, 3: 水曜, 4: 木曜, 5: 金曜, 6: 土曜
    
    if (!isRegularSeason(date) && !isPlayoffSeason(date)) {
        return false; // オフシーズンは試合なし
    }
    
    // 火曜日は一般的に試合休み（完全ではないが目安）
    return dayOfWeek !== 2;
}

module.exports = {
    isRegularSeason,
    isPlayoffSeason,
    isOffSeason,
    getCurrentSeason,
    formatGameDate,
    formatGameTime,
    getSeasonPhase,
    isGameDay
};