import java.util.Scanner;
public class Bill {
    public static void main(String[] args) {
        Scanner s=new Scanner(System.in);
        System.out.println("Enter Current Up Unit : ");
        int up_unit=s.nextInt();
        System.out.println("Enter Previous Up Unit : ");
        int old_up_unit=s.nextInt();
        int used_up_unit=up_unit-old_up_unit;
        System.out.println("Enter Total Bill Amount : ");
        double total_bill=s.nextDouble();
        System.out.println("Enter Total Used Unit (Reading Difference) : ");
        int total_unit=s.nextInt();
        double one_unit_price=total_bill/total_unit;
        double up_bill=used_up_unit*one_unit_price;
        double down_bill=total_bill-up_bill;
        System.out.println("\n\n\n\nUp Unit (Current) : "+up_unit);
        System.out.println("Up Unit (Previous) : "+old_up_unit);
        System.out.println("Used Unit (Up) :"+used_up_unit);
        System.out.println("Total Unit (Reading Difference): "+total_unit);
        System.out.println("Total Bill : "+total_bill+"\n\n\n\n");
        System.out.println("1 Unit Price : "+one_unit_price);
        System.out.println("\n*****--- Up Bill : "+up_bill+" ---*****");
        System.out.println("\nDown Bill : "+down_bill+"\n\n\n\n");
    }
}