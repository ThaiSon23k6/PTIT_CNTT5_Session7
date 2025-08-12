"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    logIn() {
        this.isLogin = true;
    }
    logOut() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}
class userAcc extends Account {
    status;
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    logIn() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Tài khoản đang hoạt động");
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}
console.log("Tài khoản user");
const user = new userAcc("1", "user123", "password", false, "user", "banned");
user.logIn();
user.logOut();
console.log("\nTài khoản admin");
const admin = new userAcc("2", "admin123", "password", true, "admin", "active");
admin.logIn();
admin.logOut();
