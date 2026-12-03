
#include <iostream>
using namespace std;

class CanteenCard
{
    private:
        string cardNumber;
        double credit;

    public:

        CanteenCard(string num)
        {
            cardNumber = num;
            credit = 0;
        }

        void topUp(double amount)
        {
            credit = credit + amount;
            cout << "Amount added successfully!" << endl;
        }

        void purchase(double amount)
        {
            if(amount <= credit)
            {
                credit = credit - amount;
                cout << "Purchase successful!" << endl;
            }
            else
            {
                cout << "Insufficient credit." << endl;
            }
        }

        void checkCredit()
        {
            cout << "Remaining Credit: " << credit << endl;
        }
};

int main()
{
    CanteenCard card("12345");

    card.topUp(1000);

    card.purchase(300);

    card.checkCredit();

    return 0;
}
