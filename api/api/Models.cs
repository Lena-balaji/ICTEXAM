using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace api
{
    public class TestTbl
    {
        [Key]
        public int UserId { get; set; }
        public string UserType { get; set; }

    }

    public class Author
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public string Bio { get; set; }

    }

    public class Category
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }

    }

    public class Book
    {
        [Key]
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public int PublicationYear { get; set; }
        public int AuthorId { get; set; }
        public int CategoryId { get; set; }
    


    }


}
