const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const dynamodb = new AWS.DynamoDB.DocumentClient({
    region: process.env.AWS_REGION || 'ap-northeast-1'
});

async function seedTeamData() {
    console.log('チームデータを初期化中...');
    
    try {
        const teamsData = JSON.parse(
            fs.readFileSync(path.join(__dirname, '../data/teams.json'), 'utf8')
        );
        
        const tableName = process.env.DYNAMODB_TABLE || 'baseball-data';
        
        // セントラル・リーグチーム登録
        for (const team of teamsData.central) {
            await dynamodb.put({
                TableName: tableName,
                Item: {
                    id: `team_${team.id}`,
                    type: 'team',
                    league: 'central',
                    ...team,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                }
            }).promise();
            console.log(`セ・リーグ ${team.name} を登録しました`);
        }
        
        // パシフィック・リーグチーム登録
        for (const team of teamsData.pacific) {
            await dynamodb.put({
                TableName: tableName,
                Item: {
                    id: `team_${team.id}`,
                    type: 'team',
                    league: 'pacific',
                    ...team,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                }
            }).promise();
            console.log(`パ・リーグ ${team.name} を登録しました`);
        }
        
        console.log('チームデータの初期化が完了しました');
        
    } catch (error) {
        console.error('チームデータ初期化エラー:', error);
    }
}

seedTeamData();