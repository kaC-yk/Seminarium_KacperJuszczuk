namespace SeminariumB.Model
{
    public class EventDB
    {
        public int id { get; set; }
        public required string EventName { get; set; }
        public string? EventDescription { get; set; }
        public required string EventLocation { get; set; }
        //public required DateTime EventDate { get; set; } = DateTime.Now; //pobierania w momencie dodania z lokalnego czasu (GMT + 1)  ten ai jets jakiś niedojebany xD chce hardcodować date mocne

    };
}
 