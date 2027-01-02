// Invented code for the screens, the same in both languages. Lines stay
// under 39 characters, so that they do not wrap on a phone.
export const heroCode = `SELECT sensor.name,
       json_agg(
         json_build_array(
           r.time, r.value
         ) ORDER BY r.time
       ) AS points
FROM readings r
JOIN sensors sensor
  ON sensor.id = r.sensor_id
WHERE r.time BETWEEN :start AND :end
GROUP BY sensor.name;`;

export const acceptCode = `@transaction.atomic
def accept(booking, interpreter):
    """All the dates, or none."""
    dates = booking.dates.open()
    dates = dates.select_for_update()

    if not dates or not all(
            d.fits(interpreter)
            for d in dates):
        raise NotAvailable

    for date in dates:
        date.assign(interpreter)`;

export const callCode = `class IncomingCall
    extends StatelessWidget {
  const IncomingCall(this.call);
  final Call call;

  Widget build(BuildContext context) {
    return CallScreen(
      title: call.language,
      subtitle: call.topic,
      onDecline: call.decline,
      onAccept: call.accept,
    );
  }
}`;

export const correctCode = `def correct(reading, corrections):
    """Only the last one in force."""
    active = [
        c for c in corrections
        if c.start <= reading.time
    ]
    if not active:
        return reading.raw

    last = max(active, key=by_start)
    return reading.raw + last.offset`;

export const findLiveCode = `def find_live(segments):
    """Only recordings repeat."""
    groups = group_by_sound(segments)

    for s in segments:
        same = groups[s.sound]
        s.recorded = len(same) > 1

    return [s for s in segments
            if not s.recorded]`;

// Only in the social image.
export const importCode = `def import_places(rows):
    """Repeat it to update."""
    known = {
        p.code: p
        for p in Place.objects.all()
    }
    new = [
        row for row in rows
        if row.code not in known
    ]
    Place.objects.bulk_create(new)
    update(known, rows)`;

// Behind the contacts, on every page.
export const contactsCode = `SELECT kind, address
FROM contacts
WHERE person = 'francesco'
ORDER BY kind;`
