package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.support.PropertySourcesPlaceholderConfigurer;
import org.springframework.core.io.FileSystemResource;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

import java.nio.file.Path;

@Configuration
@SpringBootApplication
@EntityScan("com.example.demo.model")
@EnableJpaRepositories(basePackages = "com.example.demo.repository")
public class DemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
	}

//    public PropertySourcesPlaceholderConfigurer
//    propertySourcesPlaceholderConfigurer() {
//
//        String dbResourceConfigPath = System.getenv("DB_CONFIG_HOME");
//        String dbConfigFile = "db_config.properties";
//        PropertySourcesPlaceholderConfigurer properties =
//                new PropertySourcesPlaceholderConfigurer();
//        properties.setLocation(new
//                FileSystemResource(Path.join(dbResourceConfigPath,dbConfigFile)));
//        properties.setIgnoreResourceNotFound(false);
//        return properties;
//    }
}
