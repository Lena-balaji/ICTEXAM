using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TestController(ApplicationDbContext context)
        {
            _context = context;
        }

        // POST: api/test
        [HttpPost("addTest")]
        public async Task<ActionResult<TestTbl>> Add(TestCreateDto newUserDto)
        {
            var newUser = new TestTbl
            {
                UserType = newUserDto.UserType
            };

            _context.TestTable.Add(newUser);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = newUser.UserId }, newUser);
        }


        // GET: api/test
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TestTbl>>> GetAll()
        {
            return await _context.TestTable.ToListAsync();
        }

        // Optional: GET by ID for completeness
        [HttpGet("{id}")]
        public async Task<ActionResult<TestTbl>> GetById(int id)
        {
            var user = await _context.TestTable.FindAsync(id);
            if (user == null)
                return NotFound();

            return user;
        }
    }
}
