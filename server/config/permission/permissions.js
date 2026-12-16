const permissions = {
    Admin: [
        "movie:view",
        "movie:create",
        "movie:update",
        "movie:delete",
        "customer:view",
        "customer:create"
    ],

    Customer: [
        "movie:view",
    ]
}

module.exports = permissions;