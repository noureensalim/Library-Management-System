package com.tcs.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.tcs.entity.Book;
import com.tcs.repository.BookRepository;
import com.tcs.service.BookService;

@RestController
@RequestMapping("/api/book")
@CrossOrigin(origins="http://localhost:3000")
public class BookController {
	
	@Autowired
	private BookService bookService;

	@Autowired
	private BookRepository bookRepo;
	
	@GetMapping
    public List<Book> getEmployees(@RequestParam(required = false) String search) {
        return bookService.getAllBooksFiltered(search);
    }

    @GetMapping("/{id}")
    public Book getBook(@PathVariable("id") Long id) {
        return bookRepo.findById(id).orElseThrow();
    }

    @PostMapping
    public Book create(@RequestBody Book book) { 
    	return bookService.addBook(book); 
    }

    @PutMapping("/{id}")
    public Book update(@PathVariable Long id, @RequestBody Book book) {
        book.setId(id);
        return bookService.updateBook(id, book);
    }


}
