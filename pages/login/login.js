Page({
    data: { 
      isLogin: true, 
      username: "", 
      password: "",
      showPassword: false,
      usernameError: false,
      passwordError: false,
      errorMsg: "",
      eyeOpen: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjQ3NDhCIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEgMTJzNC04IDExLTggMTEgOCAxMSA4LTQgOC0xMSA4LTExLTgtMTEtOHoiPjwvcGF0aD48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIzIj48L2NpcmNsZT48L3N2Zz4=",
      eyeClosed: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjQ3NDhCIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTE3Ljk0IDE3Ljk0QTEwLjA3IDEwLjA3IDAgMCAxIDEyIDIwYy03IDAtMTEtOC0xMS04YTE4LjQ1IDE4LjQ1IDAgMCAxIDUuMDYtNS45NE05LjkgNC4yNEE5LjEyIDkuMTIgMCAwIDEgMTIgNGM3IDAgMTEgOCAxMSA4YTE4LjUgMTguNSAwIDAgMS0yLjE2IDMuMTltLTYuNzItMS4wN2EzIDMgMCAxIDEtNC4yNC00LjI0Ij48L3BhdGg+PGxpbmUgeDE9IjEiIHkxPSIxIiB4Mj0iMjMiIHkyPSIyMyI+PC9saW5lPjwvc3ZnPg=="
    },
  
    togglePassword() {
      this.setData({ showPassword: !this.data.showPassword });
    },
  
    onInputUser(e) {
      this.setData({ username: e.detail.value, usernameError: false, errorMsg: "" });
    },
  
    onInputPass(e) {
      this.setData({ password: e.detail.value, passwordError: false, errorMsg: "" });
    },
    
    toggleMode() { 
      this.setData({ isLogin: !this.data.isLogin, usernameError: false, passwordError: false, errorMsg: "" }); 
    },
  
    handleAuth() {
      const { username, password, isLogin } = this.data;
      
      // 1. Check for empty fields
      if (!username) return this.setData({ usernameError: true, errorMsg: "Username cannot be empty" });
      if (!password) return this.setData({ passwordError: true, errorMsg: "Password cannot be empty" });
  
      let users = wx.getStorageSync('registered_users') || [];
  
      if (isLogin) {
        // --- SIGN IN LOGIC ---
        const user = users.find(u => u.username === username);
        
        if (!user) {
          return this.setData({ usernameError: true, errorMsg: "Username not found" });
        }
        
        if (user.password !== password) {
          return this.setData({ passwordError: true, errorMsg: "Incorrect password" });
        }
  
        // Success
        wx.setStorageSync('current_user', user);
        wx.showToast({ title: 'Login Success', icon: 'success' });
        setTimeout(() => wx.switchTab({ url: '/pages/asasaSlider/asasaSlider' }), 1000);
  
      } else {
        // --- SIGN UP LOGIC ---
        
        // NEW RULE: Password must be at least 4 characters to show the red error!
        if (password.length < 4) {
          return this.setData({ passwordError: true, errorMsg: "Password must be at least 4 characters" });
        }
  
        if (users.find(u => u.username === username)) {
          return this.setData({ usernameError: true, errorMsg: "Username already exists" });
        }
        
        users.push({ username, password });
        wx.setStorageSync('registered_users', users);
        wx.showToast({ title: 'Registered! Please login.', icon: 'success' });
        this.setData({ isLogin: true, passwordError: false, usernameError: false, errorMsg: "" });
      }
    }
  });