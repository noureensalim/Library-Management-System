package com.tcs.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tcs.entity.Book;


public interface BookRepository extends JpaRepository<Book, Long> {

}
