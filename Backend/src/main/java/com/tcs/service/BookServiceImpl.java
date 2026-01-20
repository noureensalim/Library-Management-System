package com.tcs.service;

import java.util.List;

import java.util.function.Consumer;
import java.util.function.Predicate;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tcs.entity.Book;
import com.tcs.repository.BookRepository;

@Service
public class BookServiceImpl implements BookService {

	
	@Autowired
	private BookRepository bookRepo;
	
	@Override
	public Book addBook(Book book) {
	
		return bookRepo.save(book);
	}

	@Override
		public List<Book> getAllBooksFiltered(String query) {
			List<Book> allBook = bookRepo.findAll(); 

	        Predicate<Book> filterLogic = book -> {
	            if (query == null || query.isEmpty()) return true;
	            String lowerQuery = query.toLowerCase();
	            return book.getTitle().toLowerCase().contains(lowerQuery) || 
	                   book.getAuthor().toLowerCase().contains(lowerQuery);
	        };

	        return allBook.stream()
	                .filter(filterLogic)
	                .collect(Collectors.toList());
		}

	@Override		
	public Book updateBook(Long id, Book book) {
		return bookRepo.findById(id).map(existingBook -> {
            // Using a Consumer (Functional Interface) to update fields
            Consumer<Book> updateAction = b -> {
                b.setTitle(book.getTitle());
                b.setAuthor(book.getAuthor());
                b.setPrice(book.getPrice());
            };
            
            updateAction.accept(existingBook);
            return bookRepo.save(existingBook);
        }).orElseThrow(() -> new RuntimeException("Book not found with id " + id));
    }
}
	
