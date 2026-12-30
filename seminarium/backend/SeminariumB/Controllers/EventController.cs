using System.Net;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SeminariumB.Model;

namespace SeminariumB.Controllers
    {
        //https://locahost:7022/api/Event/....
        [Route("api/[controller]/[action]")]
        [ApiController]
        public class EventController : ControllerBase
        {
            private readonly EventDbContext _db;
            public EventController(EventDbContext db)
            {
                _db = db;
            }

            //api/Country/List
            [ActionName("List")]
            [HttpGet]
            public async Task<ActionResult<List<EventDB>>> GetListAsync()
            {
                try
                {
                    await Task.Delay(3000);
                    return Ok(await _db.Events.ToListAsync()); //5
                }
                catch (Exception ex)
                {
#if DEBUG
                    var exception = ex;
                    while (exception.InnerException != null)
                        exception = exception.InnerException;

                    return new ObjectResult(exception.Message) { StatusCode = (int)HttpStatusCode.InternalServerError };
#else
                return new ObjectResult("Database error") { StatusCode = (int)HttpStatusCode.InternalServerError };
#endif
                }
            }

            //api/Country/ListSortedByNameDecending
            [ActionName("ListSortedByNameDecending")]
            [HttpGet]
            public List<EventDB> GetListSortedByNameDecending()
            {
                return _db.Events.OrderByDescending(c => c.EventName).ToList();
            }

            //api/Country/ByID/1
            [ActionName("ByID")]
            [HttpGet("{id:range(1,250)}")]
            public EventDB? GetByID(int id)
            {
                var country = _db.Events.Find(id);
                if (country == null)
                    throw new Exception($"Country with id {id} does not exist!");

                return country;
                //return _db.Countries.FirstOrDefault(c => c.Id == id);
                //return _db.Countries.SingleOrDefault(c => c.Id == id);
                // return _db.Countries.Where(c => c.Id == id).FirstOrDefault();
            }

            //api/Country/ListWithHotels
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

            //api/Country/Add
            [ActionName("Add")]
            [HttpPost]
            public async Task<ActionResult<int>> PostAdd(EventDB newEvent)
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var countryDB = await _db.Events.FirstOrDefaultAsync(c => c.EventName == newEvent.EventName);
                if (countryDB != null)
                    return Conflict($"Country with name {newEvent.EventName} already exists");

                _db.Events.Add(newEvent); //Add to proxy -> repository
                await _db.SaveChangesAsync(); //As batch -> one transaction; newCountry will get ID

                return Ok(newEvent.id);
            }

            //api/Country/Delete/3
            [ActionName("Delete")]
            [HttpDelete]
            public async Task<ActionResult> Delete(int id)
            {
                var eventt = _db.Events.Find(id);
                if (eventt == null)
                    return Conflict($"Country with id {id} does not exist!");

                _db.Events.Remove(eventt); // From repo
                await _db.SaveChangesAsync(); // As transaction

                return Ok();
            }

            //api/Country/Update
            [ActionName("Update")]
            [HttpPut]
            public async Task<ActionResult> PutUpdate(EventDB updatedCountry)
            {
                //I. Version
                var country = await _db.Events.FindAsync(updatedCountry.id); // Repo
                if (country == null)
                    return Conflict($"Country {updatedCountry.EventName} does not exist!");

                country.EventName = updatedCountry.EventName; // state for modified 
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

