package com.example.demo.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class LoginController {

    @RequestMapping("/")
    public String login() {
        return "login";
    }

    @PostMapping("/login")
    public String doLogin() {
        // 这里可以写登录逻辑，比如验证用户名和密码
        return "home4"; // 登录成功后跳转到home.html页面
    }

    @RequestMapping("/bb")
    public String bb() {
        return "bb";
    }
    @RequestMapping("/home")
    public String home() {
        return "home4";
    }
}

