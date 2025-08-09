using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public BooksController(ApplicationDbContext context)
        {
            _context = context;
        }

        // POST: api/books
        [HttpPost]
        public async Task<ActionResult<Book>> AddBook(BookCreateDto dto)
        {
            var book = new Book
            {
                Title = dto.Title,
                Description = dto.Description,
                PublicationYear = dto.PublicationYear,
                AuthorId = dto.AuthorId,
                CategoryId = dto.CategoryId
            };

            _context.Books.Add(book);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetBookById), new { id = book.Id }, book);
        }

        // GET: api/books
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BookDetailDto>>> GetAllBooks()
        {
            var books = await _context.Books.ToListAsync();
            var authors = await _context.Authors.ToDictionaryAsync(a => a.Id, a => a.Name);
            var categories = await _context.Categories.ToDictionaryAsync(c => c.Id, c => c.Name);

            var result = books.Select(b => new BookDetailDto
            {
                Id = b.Id,
                Title = b.Title,
                Description = b.Description,
                PublicationYear = b.PublicationYear,
                AuthorId = b.AuthorId,
                AuthorName = authors.ContainsKey(b.AuthorId) ? authors[b.AuthorId] : "Unknown",
                CategoryId = b.CategoryId,
                CategoryName = categories.ContainsKey(b.CategoryId) ? categories[b.CategoryId] : "Unknown"
            }).ToList();

            return result;
        }

        // GET: api/books/5
        [HttpGet("{id}")]
        public async Task<ActionResult<BookDetailDto>> GetBookById(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null)
                return NotFound();

            var author = await _context.Authors.FindAsync(book.AuthorId);
            var category = await _context.Categories.FindAsync(book.CategoryId);

            var dto = new BookDetailDto
            {
                Id = book.Id,
                Title = book.Title,
                Description = book.Description,
                PublicationYear = book.PublicationYear,
                AuthorId = book.AuthorId,
                AuthorName = author?.Name ?? "Unknown",
                CategoryId = book.CategoryId,
                CategoryName = category?.Name ?? "Unknown"
            };

            return dto;
        }


        // PUT: api/books/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBookTitleAndDescription(int id, BookEditDto dto)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null)
                return NotFound();

            book.Title = dto.Title;
            book.Description = dto.Description;

            await _context.SaveChangesAsync();
            return Ok();
        }




        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBook(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null)
                return NotFound();

            _context.Books.Remove(book);
            await _context.SaveChangesAsync();

            return Ok();
        }
    }




}
