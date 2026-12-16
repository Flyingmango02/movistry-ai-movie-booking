const permissions = {
    Admin: [
        "movie:view",
        "movie:create",
        "movie:update",
        "movie:delete",
        "customer:view",
        "customer:create",
        "cinema:create"
    ],

    Customer: [
        "movie:view",
    ]
}

module.exports = permissions;