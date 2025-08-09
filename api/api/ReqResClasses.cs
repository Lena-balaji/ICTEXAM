namespace api
{
    public class TestCreateDto
    {
        public string UserType { get; set; }
    }

    public class AuthorCreateDto
    {
        public string Name { get; set; }
        public string Bio { get; set; }
    }
    public class CategoryCreateDto
    {
        public string Name { get; set; }
        public string Description { get; set; }
    }

    public class BookDetailDto
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public int PublicationYear { get; set; }

        public int AuthorId { get; set; }
        public string AuthorName { get; set; }

        public int CategoryId { get; set; }
        public string CategoryName { get; set; }
    }

    public class BookCreateDto
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public int PublicationYear { get; set; }
        public int AuthorId { get; set; }
        public int CategoryId { get; set; }
    }
    public class BookEditDto
    {
        public string Title { get; set; }
        public string Description { get; set; }
    }


}
