package com.example.springdemo.web;


import com.example.springdemo.domain.User;
import com.example.springdemo.service.IUserService;
import com.example.springdemo.service.Impl.UserServiceImpl;

import javax.servlet.*;
import javax.servlet.http.*;
import javax.servlet.annotation.*;
import java.io.IOException;

@WebServlet(name = "LoginServlet", value = "/login")
public class LoginServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
      //请求的转发
       request.getRequestDispatcher("/login.html").forward(request,response);

    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        /*乱码问题的解决*/
        request.setCharacterEncoding("utf-8");
        response.setContentType("text/html; charset=utf-8");
        // 获取用户提交的用户名和密码
        String username = request.getParameter("username");
        String password = request.getParameter("password");
        System.out.println(username + "," + password);
        // 服务器检验用户的输入
        // 访问数据库==》查询username和password对应的用户
        IUserService userService = new UserServiceImpl();
        // 接口引用 = new 实现类的对象
        User denglu = userService.login(username, password);
        System.out.println(denglu);
        if (denglu == null) {
            doGet(request, response); // 登录失败，继续回登录页

        } else {
            // 根据用户的身份进行对应的跳转
            if (denglu.getRole() == 1) {
                System.out.println("当前登录的管理员");
            } else {
                System.out.println("当前登录的读者");
            }
        }
    }
}


