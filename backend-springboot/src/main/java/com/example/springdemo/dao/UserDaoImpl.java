package com.example.springdemo.dao;

import com.example.springdemo.domain.User;
import com.example.springdemo.web.JdbcUtil;
import org.apache.commons.dbutils.QueryRunner;
import org.apache.commons.dbutils.handlers.BeanHandler;
import java.sql.SQLException;

public class UserDaoImpl implements IUserDao {

    // 创建dbutils工具类的操作对象
    // 1、对于查询，使用query方法
    // 2、对于增删改，使用update方法
    //创建dbutils工具类的操作对象
    private QueryRunner runner = new QueryRunner(JdbcUtil.getDataSource());
    @Override
    public User selectByUsernameAndPassword(String username, String password) {
        String sql = "SELECT * FROM user WHERE username=? AND password=?";
        try {
            User user = runner.query(sql, new BeanHandler<>(User.class), username, password);
            return user;
        } catch (SQLException e) {
            throw new RuntimeException("登录出现异常", e);
        }
    }

}

