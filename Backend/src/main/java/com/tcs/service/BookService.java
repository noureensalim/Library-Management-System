package com.tcs.service;

import java.util.List;

import com.tcs.entity.Book;

public interface BookService {
	
	public Book addBook(Book book);
	public List<Book> getAllBooksFiltered(String query);
	public Book updateBook(Long id,Book book);

}
