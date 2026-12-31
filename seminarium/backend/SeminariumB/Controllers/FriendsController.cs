using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SeminariumB.Model;
using System.Net;
namespace SeminariumB.Controllers
{


    [Route("api/[controller]/[action]")]
    [ApiController]


    public class FriendsController : ControllerBase
    {
        private readonly FriendsDbContext _db;
        public FriendsController(FriendsDbContext db)
        {

            _db = db;
        }

        //api/Friend/List
        [ActionName("List")]
        [HttpGet]
        public async Task<ActionResult<List<Friends>>> GetListAsync()
        {
            try
            {
                await Task.Delay(3000);
                return Ok(await _db.Friends.ToListAsync()); //5
            }
            catch (Exception ex)
            {

                var exception = ex;
                while (exception.InnerException != null)
                    exception = exception.InnerException;

                return new ObjectResult(exception.Message) { StatusCode = (int)HttpStatusCode.InternalServerError };

            }
        }
        //api/Friend/ListSortedByNameDecending
        [ActionName("ListSortedByNameDecending")]
        [HttpGet]
        public List<Friends> GetListSortedByNameDecending()
        {
            return _db.Friends.OrderByDescending(c => c.FriendName).ToList();
        }

        //api/Friend/ByID/1
        [ActionName("ByID")]
        [HttpGet("{id:range(1,250)}")]
        public Friends? GetByID(int id)
        {
            var friends = _db.Friends.Find(id);
            if (friends == null)
                throw new Exception($"Friend with id {id} does not exist!");

            return (friends);
            //return _db.Countries.FirstOrDefault(c => c.Id == id);
            //return _db.Countries.SingleOrDefault(c => c.Id == id);
            // return _db.Countries.Where(c => c.Id == id).FirstOrDefault();
        }

        //api/Friend/ListWithHotels
        /*[ActionName("ListWithHotels")]
        [HttpGet]
        public async Task<ActionResult<List<object>>> GetListWithHotels()
        {
            var events = await (from c in _db.Events
                                   orderby c.EventName ascending
                                   select new
                                   {
                                       c.id,
                                       c.EventName,
                                       Events = from h in c.EventName
                                                orderby c.EventName ascending
                                                select new
                                                {
                                                    h.id,
                                                    c.EventName
                                                }
                                   }).ToListAsync();

            return Ok(events);
        }*/

        //api/Friend/Add
        [ActionName("Add")]
        [HttpPost]
        public async Task<ActionResult<int>> PostAdd(Friends newFriend)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var FriendDB = await _db.Friends.FirstOrDefaultAsync(c => c.FriendName == newFriend.FriendName);
            if (FriendDB != null)
                return Conflict($"Friend with name {newFriend.FriendName} already exists");

            _db.Friends.Add(newFriend); //Add to proxy -> repository
            await _db.SaveChangesAsync(); //As batch -> one transaction; newCountry will get ID

            return Ok(newFriend.id);
        }

        //api/Friend/Delete/3
        [ActionName("Delete")]
        [HttpDelete]
        public async Task<ActionResult> Delete(int id)
        {
            var eventt = _db.Friends.Find(id);
            if (eventt == null)
                return Conflict($"Friend with id {id} does not exist!");

            _db.Friends.Remove(eventt); // From repo
            await _db.SaveChangesAsync(); // As transaction

            return Ok();
        }

        //api/Friend/Update
        // zapewne nam nie będzie potrzebne
        [ActionName("Update")]
        [HttpPut]
        public async Task<ActionResult> PutUpdate(Friends updatedFriend)
        {
            //I. Version
            var country = await _db.Friends.FindAsync(updatedFriend.id); // Repo
            if (country == null)
                return Conflict($"Friend {updatedFriend.FriendName} does not exist!");

            country.FriendName = updatedFriend.FriendName; // state for modified 
            await _db.SaveChangesAsync(); // As transaction

            // II. Version - 1) 2 connections; 2) props manual update
            //if (!_db.Countries.AsNoTracking().Any(c => c.Id == updatedCountry.Id))
            //    return Conflict($"Country {updatedCountry.Name} does not exist!");

            //_db.Entry(updatedCountry).State = EntityState.Modified; //Repo
            //await _db.SaveChangesAsync();

            return Ok();
        }
    }




}

