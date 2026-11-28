package com.example.springdemo.service;


import com.example.springdemo.domain.User;

import java.util.List;

public interface IUserService {

    //登录
    User login(String username , String password);

}

