package com.example.springdemo.dao;


import com.example.springdemo.domain.User;

public interface IUserDao {

    //根据用户名和密码查询用户
    User selectByUsernameAndPassword(String username , String password);

}
