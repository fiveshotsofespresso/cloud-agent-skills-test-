import random

def roll_dice(sides=6):
    return random.randint(1, sides)

if __name__ == "__main__":
    for i in range(5):
        print(f"Roll {i+1}: {roll_dice()}")
