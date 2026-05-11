def kiss(n):
    for i in range(1, n+1):
        m=i
        p='th'
        if m>10 and m<20:
            p='th'
        else:    
            while m>10:
                m=m%10
            if m==1:
                p='st'
            elif m==2:
                p='nd'
            elif m==3:
                p='rd'
            else:
                p='th'
        print(f'I love you ❤️😘❤️. Your {i}{p} kiss 😘')
        
def ask():
    print('Sayan wants to give you kisses😘😘😘')                
    n=int(input('How many kisses do you want?\n Type a number: '))
    print('Are you sure?')
    answer=input('Type yes or no: ')
    if answer.lower()=='yes':
        kiss(n)
    else:
        print('Think again!')
        ask()                

ask()                        