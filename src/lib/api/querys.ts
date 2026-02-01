export const HeaderUserData = `
query UserData($userId: UUID!) {
    userById(id: $userId) {
        avatarUrl
        nickName
        id
        userName
    }
}
`;