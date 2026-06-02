package Java_Exercises;
import java.util.List;
import java.util.stream.Collectors;

public class RecordsExample {

    record Person(String name, int age) {}

    public static void main(String[] args) {
        Person p1 = new Person("Alice", 25);
        Person p2 = new Person("Bob", 17);
        Person p3 = new Person("Charlie", 30);
        Person p4 = new Person("Diana", 15);

        System.out.println(p1);
        System.out.println(p2);

        List<Person> people = List.of(p1, p2, p3, p4);

        // Filter adults using Stream
        List<Person> adults = people.stream()
                .filter(p -> p.age() >= 18)
                .collect(Collectors.toList());

        System.out.println("\nAdults (18+):");
        adults.forEach(System.out::println);
    }
}