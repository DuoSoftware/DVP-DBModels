// Per-company SMPP gateway used by DVP-SMPPClient.
// One row per company/tenant. "Password" holds the encrypted gateway password (never plain text).
// TON/NPI columns are the SMPP type-of-number / numbering-plan-indicator values sent to the gateway.
module.exports = function(sequelize, DataTypes) {
    var SMPPGateway = sequelize.define('CSDB_SMPPGateway',
        {
            id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
            CompanyId: {type: DataTypes.INTEGER, allowNull: false},
            TenantId: {type: DataTypes.INTEGER, allowNull: false},
            Host: {type: DataTypes.STRING, allowNull: false},
            Port: {type: DataTypes.INTEGER, allowNull: false},
            SystemId: {type: DataTypes.STRING, allowNull: false},
            Password: {type: DataTypes.TEXT, allowNull: false},
            SystemType: DataTypes.STRING,
            AddressRange: DataTypes.STRING,
            BindTon: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 1},
            BindNpi: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 1},
            SourceAddr: DataTypes.STRING,
            SourceAddrTon: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 1},
            SourceAddrNpi: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 1},
            DestAddrTon: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 1},
            DestAddrNpi: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 1},
            IsActive: {type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true}
        },
        {
            indexes: [
                {unique: true, fields: ['CompanyId', 'TenantId']}
            ]
        }
    );

    return SMPPGateway;
};
